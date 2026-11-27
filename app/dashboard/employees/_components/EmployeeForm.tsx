'use client'
import { Button, Input } from '@nextui-org/react'
import { Employee, Manager, Terminal } from '@/entities'
import { ActionResult } from '@/helpers/result'
import { useActionForm } from '@/helpers/useActionForm'
import { useModalClose } from '@/components/FormModal'
import SelectField from '@/components/SelectField'

interface EmployeeFormProps {
  action: (formData: FormData) => Promise<ActionResult>
  employee?: Employee
  /** Solo el Admin puede listar managers; para el resto llega vacío y el campo no se muestra */
  managers: Manager[]
  terminals: Terminal[]
}

export default function EmployeeForm({ action, employee, managers, terminals }: EmployeeFormProps) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(action, { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
      <Input name="employeeName" label="Nombre" defaultValue={employee?.employeeName} isRequired maxLength={30} />
      <Input name="employeeLastName" label="Apellidos" defaultValue={employee?.employeeLastName} isRequired maxLength={70} />
      <Input name="employeeEmail" type="email" label="Correo electrónico" defaultValue={employee?.employeeEmail} isRequired />
      <Input
        name="employeePhoneNumber"
        label="Teléfono"
        placeholder="6141234567"
        defaultValue={employee?.employeePhoneNumber}
        isRequired
        pattern="\d{10}"
        maxLength={10}
        description="10 dígitos"
      />
      <SelectField label="Terminal" name="terminalId" defaultValue={employee?.terminal?.terminalId ?? ''} className="sm:col-span-2">
        <option value="">Sin terminal asignada</option>
        {terminals.map((terminal) => (
          <option key={terminal.terminalId} value={terminal.terminalId}>
            {terminal.terminalName} · {terminal.terminalCity}
          </option>
        ))}
      </SelectField>
      {managers.length > 0 && (
        <SelectField label="Manager" name="managerId" defaultValue={employee?.manager?.managerId ?? ''} className="sm:col-span-2">
          <option value="">Sin manager</option>
          {managers.map((manager) => (
            <option key={manager.managerId} value={manager.managerId}>
              {manager.managerFullName}
            </option>
          ))}
        </SelectField>
      )}
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger sm:col-span-2" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold sm:col-span-2">
        {employee ? 'Guardar cambios' : 'Crear empleado'}
      </Button>
    </form>
  )
}
