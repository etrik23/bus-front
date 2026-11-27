'use client'
import { useState } from 'react'
import { Button, Input } from '@nextui-org/react'
import { LuEye, LuEyeOff, LuRefreshCw } from 'react-icons/lu'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'
import { generatePassword } from '@/helpers/format'

interface AccountFormProps {
  action: (formData: FormData) => Promise<ActionResult>
  defaultEmail?: string
  defaultName?: string
}

// Crea la cuenta de acceso (correo + contraseña) de un empleado o manager
export default function AccountForm({ action, defaultEmail, defaultName }: AccountFormProps) {
  const [password, setPassword] = useState('')
  const [visible, setVisible] = useState(false)
  const { pending, error, onSubmit } = useActionForm(action)

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input name="userFullName" label="Nombre completo" defaultValue={defaultName} isRequired maxLength={100} />
      <Input name="userEmail" type="email" label="Correo de la cuenta" defaultValue={defaultEmail} isRequired />
      <Input
        name="userPassword"
        label="Contraseña"
        type={visible ? 'text' : 'password'}
        value={password}
        onValueChange={setPassword}
        isRequired
        minLength={8}
        maxLength={72}
        description="Mínimo 8 caracteres. Compártela con la persona de forma segura."
        endContent={
          <button type="button" onClick={() => setVisible((v) => !v)} aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}>
            {visible ? <LuEyeOff className="text-ink-500" /> : <LuEye className="text-ink-500" />}
          </button>
        }
      />
      <Button
        type="button"
        variant="flat"
        radius="full"
        size="sm"
        startContent={<LuRefreshCw />}
        onPress={() => {
          setPassword(generatePassword())
          setVisible(true)
        }}
      >
        Generar contraseña
      </Button>
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" fullWidth isLoading={pending} className="font-semibold">
        Crear cuenta
      </Button>
    </form>
  )
}
