'use client'
import { Button, Input } from '@nextui-org/react'
import { Terminal } from '@/entities'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'
import { useModalClose } from '@/components/FormModal'

interface TerminalFormProps {
  action: (formData: FormData) => Promise<ActionResult>
  terminal?: Terminal
}

export default function TerminalForm({ action, terminal }: TerminalFormProps) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(action, { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input name="terminalName" label="Nombre de la terminal" placeholder="Terminal Chihuahua" defaultValue={terminal?.terminalName} isRequired maxLength={80} className="sm:col-span-2" />
      <Input name="terminalCity" label="Ciudad" defaultValue={terminal?.terminalCity} isRequired maxLength={60} />
      <Input name="terminalState" label="Estado" defaultValue={terminal?.terminalState} isRequired maxLength={60} />
      <Input name="terminalAddress" label="Dirección" defaultValue={terminal?.terminalAddress ?? ''} maxLength={200} description="Opcional" className="sm:col-span-2" />
      <Input name="terminalPhone" label="Teléfono" defaultValue={terminal?.terminalPhone ?? ''} pattern="\d{10}" maxLength={10} description="Opcional · 10 dígitos" className="sm:col-span-2" />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold sm:col-span-2">
        {terminal ? 'Guardar cambios' : 'Crear terminal'}
      </Button>
    </form>
  )
}
