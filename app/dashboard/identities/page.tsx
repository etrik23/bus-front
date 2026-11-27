import type { Metadata } from 'next'
import { LuShieldCheck } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { User } from '@/entities'
import { formatDateTime } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import { TableCard, Td, Th } from '@/components/DataTable'
import IdentityActions from './_components/IdentityActions'

export const metadata: Metadata = { title: 'Verificación de identidad' }

export default async function IdentitiesPage() {
  const pending = await api<User[]>('/auth/identity/pending')

  return (
    <>
      <PageHeader
        title="Verificación de identidad"
        description="Revisa los documentos que subieron los clientes. Los archivos son privados y el enlace dura 5 minutos."
      />

      {pending.length === 0 ? (
        <EmptyState icon={<LuShieldCheck />} title="Todo al día" description="No hay documentos pendientes de revisión." />
      ) : (
        <TableCard>
          <thead>
            <tr>
              <Th>Cliente</Th>
              <Th>Correo</Th>
              <Th>Registro</Th>
              <Th className="text-right">Acciones</Th>
            </tr>
          </thead>
          <tbody>
            {pending.map((user) => (
              <tr key={user.userId}>
                <Td className="font-semibold">{user.userFullName}</Td>
                <Td className="text-ink-500">{user.userEmail}</Td>
                <Td>{formatDateTime(user.userCreatedAt)}</Td>
                <Td>
                  <IdentityActions userId={user.userId} />
                </Td>
              </tr>
            ))}
          </tbody>
        </TableCard>
      )}
    </>
  )
}
