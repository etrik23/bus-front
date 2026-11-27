import type { Metadata } from 'next'
import Link from 'next/link'
import { LuBriefcase, LuPlus } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Manager, Terminal } from '@/entities'
import { formatMoney } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import FormModal from '@/components/FormModal'
import StatusChip from '@/components/StatusChip'
import StaffAvatar from '@/components/StaffAvatar'
import { TableCard, Td, Th } from '@/components/DataTable'
import createManager from '@/actions/managers/create'
import ManagerForm from './_components/ManagerForm'

export const metadata: Metadata = { title: 'Managers' }

export default async function ManagersPage() {
  const [managers, terminals] = await Promise.all([api<Manager[]>('/managers'), api<Terminal[]>('/terminals/active')])

  const total = managers.reduce((sum, manager) => sum + manager.managerSalary, 0)

  return (
    <>
      <PageHeader
        title="Managers"
        description={
          managers.length > 0
            ? `${managers.length} ${managers.length === 1 ? 'manager' : 'managers'} · nómina mensual ${formatMoney(total)}`
            : 'Solo el administrador gestiona a los managers.'
        }
        action={
          <FormModal title="Nuevo manager" trigger={<><LuPlus /> Nuevo manager</>}>
            <ManagerForm action={createManager} terminals={terminals} />
          </FormModal>
        }
      />

      {managers.length === 0 ? (
        <EmptyState icon={<LuBriefcase />} title="Aún no hay managers" description="Crea el primero con el botón de arriba." />
      ) : (
        <TableCard>
          <thead>
            <tr>
              <Th>Nombre</Th>
              <Th>Terminal</Th>
              <Th>Correo</Th>
              <Th>Teléfono</Th>
              <Th>Salario</Th>
              <Th>Cuenta</Th>
            </tr>
          </thead>
          <tbody>
            {managers.map((manager) => (
              <tr key={manager.managerId} className="transition-colors hover:bg-sand-50">
                <Td>
                  <Link href={`/dashboard/managers/${manager.managerId}`} className="flex items-center gap-3 font-semibold text-brand-700 hover:underline">
                    <StaffAvatar name={manager.managerFullName} photoUrl={manager.photoUrl} size="sm" />
                    {manager.managerFullName}
                  </Link>
                </Td>
                <Td>{manager.terminal?.terminalName ?? <span className="text-ink-500">Sin terminal</span>}</Td>
                <Td className="text-ink-500">{manager.managerEmail}</Td>
                <Td>{manager.managerPhoneNumber}</Td>
                <Td>{formatMoney(manager.managerSalary)}</Td>
                <Td>
                  <StatusChip status={manager.user ? 'ACTIVE' : 'NONE'} label={manager.user ? 'Activa' : 'Sin cuenta'} />
                </Td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      )}
    </>
  )
}
