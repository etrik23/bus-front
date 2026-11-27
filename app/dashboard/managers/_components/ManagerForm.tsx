'use client'
import { Button, Input } from '@nextui-org/react'
import { Manager, Terminal } from '@/entities'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'
import { useModalClose } from '@/components/FormModal'
import SelectField from '@/components/SelectField'

interface ManagerFormProps {
  action: (formData: FormData) => Promise<ActionResult>
  manager?: Manager
  terminals: Terminal[]
}

export default function ManagerForm({ action, manager, terminals }: ManagerFormProps) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(action, { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input name="managerFullName" label="Nombre completo" defaultValue={manager?.managerFullName} isRequired maxLength={80} className="sm:col-span-2" />
      <Input name="managerEmail" type="email" label="Correo electrónico" defaultValue={manager?.managerEmail} isRequired />
      <Input
        name="managerPhoneNumber"
        label="Teléfono"
        placeholder="6141234567"
        defaultValue={manager?.managerPhoneNumber}
        isRequired
        pattern="\d{10}"
        maxLength={10}
        description="10 dígitos"
      />
      <SelectField label="Terminal de autobuses" name="terminalId" defaultValue={manager?.terminal?.terminalId ?? ''} className="sm:col-span-2">
        <option value="">Sin terminal asignada</option>
        {terminals.map((terminal) => (
          <option key={terminal.terminalId} value={terminal.terminalId}>
            {terminal.terminalName} · {terminal.terminalCity}
          </option>
        ))}
      </SelectField>
      <Input
        name="managerSalary"
        type="number"
        label="Salario (MXN)"
        min={1}
        step="any"
        defaultValue={manager ? String(manager.managerSalary) : undefined}
        isRequired
        className="sm:col-span-2"
      />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold sm:col-span-2">
        {manager ? 'Guardar cambios' : 'Crear manager'}
      </Button>
    </form>
  )
}
