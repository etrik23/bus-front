'use client'
import { Button, Input } from '@nextui-org/react'
import updateProfile from '@/actions/users/update-profile'
import { useActionForm } from '@/helpers/useActionForm'
import { User } from '@/entities'

export default function ProfileForm({ user }: { user: User }) {
  const { pending, error, onSubmit } = useActionForm(updateProfile, { resetOnSuccess: false })

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input label="Correo electrónico" value={user.userEmail} isReadOnly description="El correo no se puede cambiar" />
      <Input name="userFullName" label="Nombre completo" defaultValue={user.userFullName} isRequired maxLength={100} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input name="userPassword" type="password" label="Nueva contraseña" description="Déjalo vacío para no cambiarla" minLength={8} maxLength={72} autoComplete="new-password" />
        <Input name="repeatPassword" type="password" label="Repetir contraseña" autoComplete="new-password" />
      </div>
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold">
        Guardar cambios
      </Button>
    </form>
  )
}
