'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Button, Input } from '@nextui-org/react'
import { LuEye, LuEyeOff, LuLock, LuMail } from 'react-icons/lu'
import login from '@/actions/auth/login'
import { useActionForm } from '@/helpers/useActionForm'
import { isStaff } from '@/helpers/roles'

// Solo se acepta redirigir a rutas internas
const safeNext = (next?: string) => (next && next.startsWith('/') && !next.startsWith('//') ? next : undefined)

export default function LoginForm({ next, expired }: { next?: string; expired: boolean }) {
  const router = useRouter()
  const [visible, setVisible] = useState(false)

  const { pending, error, onSubmit } = useActionForm(login, {
    successMessage: 'Bienvenido de vuelta',
    onSuccess: (result) => {
      router.push(safeNext(next) ?? (isStaff(result.data.roles) ? '/dashboard' : '/'))
      router.refresh()
    },
  })

  return (
    <form onSubmit={onSubmit} className="animate-fade-up space-y-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Iniciar sesión</h1>
        <p className="mt-1 text-ink-500">Entra para comprar y ver tus boletos.</p>
      </div>

      {expired && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800" role="status">
          Tu sesión venció. Inicia sesión de nuevo para continuar.
        </p>
      )}

      <Input
        name="userEmail"
        type="email"
        label="Correo electrónico"
        isRequired
        autoComplete="email"
        startContent={<LuMail className="text-ink-500" />}
      />
      <Input
        name="userPassword"
        type={visible ? 'text' : 'password'}
        label="Contraseña"
        isRequired
        autoComplete="current-password"
        startContent={<LuLock className="text-ink-500" />}
        endContent={
          <button type="button" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
            {visible ? <LuEyeOff className="text-ink-500" /> : <LuEye className="text-ink-500" />}
          </button>
        }
      />

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}

      <Button type="submit" color="primary" radius="full" size="lg" fullWidth isLoading={pending} className="font-semibold">
        Iniciar sesión
      </Button>

      <p className="text-center text-sm text-ink-500">
        ¿No tienes una cuenta?{' '}
        <Link href="/registro" className="font-semibold text-brand-700 hover:underline">
          Regístrate
        </Link>
      </p>
    </form>
  )
}
