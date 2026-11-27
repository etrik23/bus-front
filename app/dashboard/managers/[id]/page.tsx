import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { LuArrowLeft, LuTrash2 } from 'react-icons/lu'
import { api, ApiError } from '@/helpers/api'
import { Manager, Terminal } from '@/entities'
import PageHeader from '@/components/PageHeader'
import AccountForm from '@/components/AccountForm'
import ConfirmButton from '@/components/ConfirmButton'
import StatusChip from '@/components/StatusChip'
import StaffAvatar from '@/components/StaffAvatar'
import PhotoUpload from '@/components/PhotoUpload'
import uploadManagerPhoto from '@/actions/managers/upload-photo'
import updateManager from '@/actions/managers/update'
import deleteManager from '@/actions/managers/delete'
import registerManager from '@/actions/users/register-manager'
import ManagerForm from '../_components/ManagerForm'

export const metadata: Metadata = { title: 'Detalle del manager' }

export default async function ManagerPage({ params }: { params: { id: string } }) {
  try {
    const [manager, terminals] = await Promise.all([
      api<Manager>(`/managers/${params.id}`),
      api<Terminal[]>('/terminals/active'),
    ])
    const employees = manager.employees ?? []

    return (
      <>
        <Link href="/dashboard/managers" className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-ink-500 hover:text-ink">
          <LuArrowLeft /> Volver a managers
        </Link>
        <PageHeader
          title={manager.managerFullName}
          description={`${manager.terminal?.terminalName ?? 'Sin terminal'} · ${employees.length} ${employees.length === 1 ? 'empleado a su cargo' : 'empleados a su cargo'}`}
          action={
            <ConfirmButton
              action={deleteManager.bind(null, manager.managerId)}
              label={<><LuTrash2 /> Eliminar</>}
              title="Eliminar manager"
              message={`Se eliminará a ${manager.managerFullName} junto con su cuenta de acceso. Sus empleados quedarán sin manager asignado.`}
              confirmLabel="Eliminar"
            />
          }
        />

        <div className="grid gap-6 xl:grid-cols-2">
          <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="mb-5 text-lg font-bold">Datos del manager</h2>
            <ManagerForm action={updateManager.bind(null, manager.managerId)} manager={manager} terminals={terminals} />
          </section>

          <div className="space-y-6">
            <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
              <h2 className="mb-5 text-lg font-bold">Foto</h2>
              <div className="flex flex-wrap items-center gap-6">
                <StaffAvatar name={manager.managerFullName} photoUrl={manager.photoUrl} size="xl" />
                <div className="min-w-[220px] flex-1">
                  <PhotoUpload action={uploadManagerPhoto.bind(null, manager.managerId)} />
                </div>
              </div>
            </section>

            <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
              <div className="mb-5 flex items-center justify-between gap-3">
                <h2 className="text-lg font-bold">Cuenta de acceso</h2>
                <StatusChip status={manager.user ? 'ACTIVE' : 'NONE'} label={manager.user ? 'Activa' : 'Sin cuenta'} />
              </div>
              {manager.user ? (
                <p className="text-sm text-ink-600">
                  Inicia sesión con <b>{manager.user.userEmail}</b>.
                </p>
              ) : (
                <>
                  <p className="mb-4 text-sm text-ink-500">Crea una cuenta para que pueda entrar al panel.</p>
                  <AccountForm action={registerManager.bind(null, manager.managerId)} defaultEmail={manager.managerEmail} defaultName={manager.managerFullName} />
                </>
              )}
            </section>

            {employees.length > 0 && (
              <section className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
                <h2 className="mb-4 text-lg font-bold">Empleados a su cargo</h2>
                <ul className="divide-y divide-sand-200">
                  {employees.map((employee) => (
                    <li key={employee.employeeId} className="py-2.5">
                      <Link href={`/dashboard/employees/${employee.employeeId}`} className="font-semibold hover:text-brand-700">
                        {employee.employeeName} {employee.employeeLastName}
                      </Link>
                      <p className="text-xs text-ink-500">{employee.employeeEmail}</p>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </>
    )
  } catch (error) {
    if (error instanceof ApiError && (error.status === 404 || error.status === 400)) notFound()
    throw error
  }
}
