'use client'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@nextui-org/react'
import { LuLock, LuMail, LuUser } from 'react-icons/lu'
import register from '@/actions/auth/register'
import { useActionForm } from '@/helpers/useActionForm'

export default function RegisterForm() {
  const router = useRouter()
  const { pending, error, onSubmit } = useActionForm(register, {
    onSuccess: () => {
      router.push('/')
      router.refresh()
    },
  })

  return (
    <form onSubmit={onSubmit} className="animate-fade-up space-y-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Crea tu cuenta</h1>
        <p className="mt-1 text-ink-500">Es gratis y toma menos de un minuto.</p>
      </div>

      <Input name="userFullName" label="Nombre completo" isRequired maxLength={100} autoComplete="name" startContent={<LuUser className="text-ink-500" />} />
      <Input name="userEmail" type="email" label="Correo electrónico" isRequired autoComplete="email" startContent={<LuMail className="text-ink-500" />} />
      <Input
        name="userPassword"
        type="password"
        label="Contraseña"
        description="Mínimo 8 caracteres"
        isRequired
        minLength={8}
        maxLength={72}
        autoComplete="new-password"
        startContent={<LuLock className="text-ink-500" />}
      />
      <Input name="repeatPassword" type="password" label="Repetir contraseña" isRequired minLength={8} autoComplete="new-password" startContent={<LuLock className="text-ink-500" />} />

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" color="primary" radius="full" size="lg" fullWidth isLoading={pending} className="font-semibold">
        Crear cuenta
      </Button>

      <p className="text-center text-sm text-ink-500">
        ¿Ya tienes una cuenta?{' '}
        <Link href="/login" className="font-semibold text-brand-700 hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  )
}
