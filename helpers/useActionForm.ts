'use client'
import { FormEvent, useState } from 'react'
import { toast } from 'sonner'
import { ActionResult } from './result'

type Success<T> = Extract<ActionResult<T>, { ok: true }>

interface FormOptions<T> {
  successMessage?: string
  onSuccess?: (result: Success<T>) => void
  resetOnSuccess?: boolean
}

/** Maneja un <form> que llama a una server action: estado de carga, errores y toasts. */
export function useActionForm<T>(
  action: (formData: FormData) => Promise<ActionResult<T>>,
  options: FormOptions<T> = {},
) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)

    setPending(true)
    setError(null)
    try {
      const result = await action(formData)
      if (!result.ok) {
        setError(result.message)
        toast.error(result.message)
        return
      }
      toast.success(options.successMessage ?? result.message ?? 'Listo')
      if (options.resetOnSuccess) form.reset()
      options.onSuccess?.(result)
    } finally {
      setPending(false)
    }
  }

  return { pending, error, onSubmit }
}

/** Para botones (eliminar, cancelar, aprobar...) que ejecutan una server action. */
export function useRunner() {
  const [pending, setPending] = useState(false)

  async function run<T>(
    fn: () => Promise<ActionResult<T>>,
    options: { successMessage?: string; onSuccess?: (result: Success<T>) => void } = {},
  ) {
    setPending(true)
    try {
      const result = await fn()
      if (!result.ok) {
        toast.error(result.message)
        return result
      }
      toast.success(options.successMessage ?? result.message ?? 'Listo')
      options.onSuccess?.(result)
      return result
    } finally {
      setPending(false)
    }
  }

  return { pending, run }
}
