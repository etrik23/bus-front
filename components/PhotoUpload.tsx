'use client'
import { useState } from 'react'
import { Button } from '@nextui-org/react'
import { LuCamera } from 'react-icons/lu'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'

interface PhotoUploadProps {
  action: (formData: FormData) => Promise<ActionResult>
}

// Sube una foto (JPG, PNG o WEBP, máx. 3 MB) a AWS a través del API
export default function PhotoUpload({ action }: PhotoUploadProps) {
  const [fileName, setFileName] = useState('')
  const { pending, error, onSubmit } = useActionForm(action, {
    resetOnSuccess: true,
    onSuccess: () => setFileName(''),
  })

  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <label className="flex cursor-pointer items-center gap-3 rounded-xl border-2 border-dashed border-sand-300 bg-sand-50 p-3 text-sm transition-colors hover:border-brand-400">
        <LuCamera className="shrink-0 text-xl text-ink-500" />
        <span className="min-w-0 flex-1 truncate">{fileName || 'Elegir foto (JPG, PNG o WEBP · máx. 3 MB)'}</span>
        <input
          type="file"
          name="photo"
          required
          accept="image/png,image/jpeg,image/webp"
          className="sr-only"
          onChange={(event) => setFileName(event.target.files?.[0]?.name ?? '')}
        />
      </label>
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" size="sm" isLoading={pending} isDisabled={!fileName} className="font-semibold">
        Subir foto
      </Button>
    </form>
  )
}
