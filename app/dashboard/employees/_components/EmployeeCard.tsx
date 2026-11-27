import Link from 'next/link'
import { LuBuilding2, LuMail, LuPhone } from 'react-icons/lu'
import { Employee } from '@/entities'
import StatusChip from '@/components/StatusChip'
import StaffAvatar from '@/components/StaffAvatar'

export default function EmployeeCard({ employee }: { employee: Employee }) {
  const fullName = `${employee.employeeName} ${employee.employeeLastName}`

  return (
    <Link
      href={`/dashboard/employees/${employee.employeeId}`}
      className="group flex flex-col rounded-3xl border border-sand-300 bg-white p-6 shadow-soft transition-all hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-center gap-4">
        <StaffAvatar name={fullName} photoUrl={employee.photoUrl} />
        <div className="min-w-0">
          <h2 className="truncate text-lg font-bold">
            {employee.employeeName} {employee.employeeLastName}
          </h2>
          <p className="truncate text-xs text-ink-500">
            {employee.manager ? `Reporta a ${employee.manager.managerFullName}` : 'Sin manager asignado'}
          </p>
        </div>
      </div>
      <div className="mt-5 space-y-1.5 text-sm text-ink-600">
        <p className="flex items-center gap-2 truncate"><LuMail className="shrink-0 text-ink-500" /> {employee.employeeEmail}</p>
        <p className="flex items-center gap-2"><LuPhone className="shrink-0 text-ink-500" /> {employee.employeePhoneNumber}</p>
        <p className="flex items-center gap-2 truncate"><LuBuilding2 className="shrink-0 text-ink-500" /> {employee.terminal?.terminalName ?? 'Sin terminal'}</p>
      </div>
      <div className="mt-5">
        <StatusChip status={employee.user ? 'ACTIVE' : 'NONE'} label={employee.user ? 'Con acceso al sistema' : 'Sin cuenta'} />
      </div>
    </Link>
  )
}
