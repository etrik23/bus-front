import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuArrowLeft, LuTrash2 } from 'react-icons/lu'
import { api, ApiError } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { hasRole, ROLES } from '@/helpers/roles'
import { Employee, Manager, Terminal } from '@/entities'
import PageHeader from '@/components/PageHeader'
import AccountForm from '@/components/AccountForm'
import ConfirmButton from '@/components/ConfirmButton'
import StatusChip from '@/components/StatusChip'
import StaffAvatar from '@/components/StaffAvatar'
import PhotoUpload from '@/components/PhotoUpload'
import uploadEmployeePhoto from '@/actions/employees/upload-photo'
import updateEmployee from '@/actions/employees/update'
import deleteEmployee from '@/actions/employees/delete'
import registerEmployee from '@/actions/users/register-employee'
import EmployeeForm from '../_components/EmployeeForm'

export const metadata: Metadata = { title: 'Detalle del empleado' }

export default async function EmployeePage({ params }: { params: { id: string } }) {
  const isAdmin = hasRole(getSession()?.roles ?? [], ROLES.ADMIN)

  try {
    const [employee, managers, terminals] = await Promise.all([
      api<Employee>(`/employees/${params.id}`),
      isAdmin ? api<Manager[]>('/managers').catch(() => [] as Manager[]) : Promise.resolve([] as Manager[]),
      api<Terminal[]>('/terminals/active'),
    ])
    const fullName = `${employee.employeeName} ${employee.employeeLastName}`

    return (
      <>
        <Link href="/dashboard/employees" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink">
          <LuArrowLeft /> Volver a empleados
        </Link>
        <PageHeader
          title={fullName}
          description={[employee.terminal?.terminalName ?? 'Sin terminal', employee.manager ? `Reporta a ${employee.manager.managerFullName}` : 'Sin manager asignado'].join(' · ')}
          action={
            <ConfirmButton
              action={deleteEmployee.bind(null, employee.employeeId)}
              label={<><LuTrash2 /> Eliminar</>}
              title="Eliminar empleado"
              message={`Se eliminará a ${fullName} junto con su cuenta de acceso. Esta acción no se puede deshacer.`}
              confirmLabel="Eliminar"
            />
          }
        />

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="mb-5 text-lg font-bold">Datos del empleado</h2>
            <EmployeeForm action={updateEmployee.bind(null, employee.employeeId)} employee={employee} managers={managers} terminals={terminals} />
          </section>

          <div className="space-y-6">
          <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="mb-5 text-lg font-bold">Foto</h2>
            <div className="flex flex-wrap items-center gap-6">
              <StaffAvatar name={fullName} photoUrl={employee.photoUrl} size="xl" />
              <div className="min-w-[220px] flex-1">
                <PhotoUpload action={uploadEmployeePhoto.bind(null, employee.employeeId)} />
              </div>
            </div>
          </section>

          <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold">Cuenta de acceso</h2>
              <StatusChip status={employee.user ? 'ACTIVE' : 'NONE'} label={employee.user ? 'Activa' : 'Sin cuenta'} />
            </div>
            {employee.user ? (
              <p className="text-sm text-ink-600">
                Inicia sesión con <b>{employee.user.userEmail}</b>.
              </p>
            ) : (
              <>
                <p className="mb-4 text-sm text-ink-500">Crea una cuenta para que pueda entrar al panel.</p>
                <AccountForm action={registerEmployee.bind(null, employee.employeeId)} defaultEmail={employee.employeeEmail} defaultName={fullName} />
              </>
            )}
          </section>
          </div>
        </div>
      </>
    )
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound()
    throw error
  }
}
