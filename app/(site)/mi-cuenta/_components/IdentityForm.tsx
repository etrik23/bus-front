'use client'
import { Button } from '@nextui-org/react'
import { LuUpload } from 'react-icons/lu'
import uploadIdentity from '@/actions/identity/upload'
import { useActionForm } from '@/helpers/useActionForm'

export default function IdentityForm({ replace }: { replace: boolean }) {
  const { pending, error, onSubmit } = useActionForm(uploadIdentity, { resetOnSuccess: true })

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <label className="block">
        <span className="mb-1.5 block text-sm font-medium text-ink-700">
          {replace ? 'Subir un documento nuevo' : 'Identificación oficial (INE, pasaporte o licencia)'}
        </span>
        <input
          type="file"
          name="identityDocument"
          required
          accept="image/png,image/jpeg,application/pdf"
          className="block w-full cursor-pointer rounded-xl border-2 border-dashed border-sand-300 bg-sand-50 p-3 text-sm file:mr-4 file:rounded-full file:border-0 file:bg-brand-600 file:px-4 file:py-2 file:font-semibold file:text-white hover:border-brand-400"
        />
        <span className="mt-1.5 block text-xs text-ink-500">JPG, PNG o PDF · máximo 5 MB</span>
      </label>
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} startContent={<LuUpload />} className="font-semibold">
        Enviar documento
      </Button>
    </form>
  )
}
