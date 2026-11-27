import type { Metadata } from 'next'
import { LuPlus, LuUsers } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { hasRole, ROLES } from '@/helpers/roles'
import { Employee, Manager, Terminal } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import FormModal from '@/components/FormModal'
import createEmployee from '@/actions/employees/create'
import EmployeeCard from './_components/EmployeeCard'
import EmployeeForm from './_components/EmployeeForm'

export const metadata: Metadata = { title: 'Empleados' }

export default async function EmployeesPage() {
  const isAdmin = hasRole(getSession()?.roles ?? [], ROLES.ADMIN)
  const [employees, managers, terminals] = await Promise.all([
    api<Employee[]>('/employees'),
    // /managers es solo para Admin
    isAdmin ? api<Manager[]>('/managers').catch(() => [] as Manager[]) : Promise.resolve([] as Manager[]),
    api<Terminal[]>('/terminals/active'),
  ])

  return (
    <>
      <PageHeader
        title="Empleados"
        description="Personal que vende y atiende boletos."
        action={
          <FormModal title="Nuevo empleado" trigger={<><LuPlus /> Nuevo empleado</>}>
            <EmployeeForm action={createEmployee} managers={managers} terminals={terminals} />
          </FormModal>
        }
      />

      {employees.length === 0 ? (
        <EmptyState icon={<LuUsers />} title="Aún no hay empleados" description="Crea el primero con el botón de arriba." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {employees.map((employee) => (
            <EmployeeCard key={employee.employeeId} employee={employee} />
          ))}
        </div>
      )}
    </>
  )
}
