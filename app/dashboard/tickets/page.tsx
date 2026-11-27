import type { Metadata } from 'next'
import { api } from '@/helpers/api'
import { getSession } from '@/helpers/session'
import { hasRole, ROLES } from '@/helpers/roles'
import { Ticket } from '@/entities'
import { formatDateTime, formatMoney } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import StatusChip from '@/components/StatusChip'
import { TableCard, Td, Th } from '@/components/DataTable'
import TicketActions from './_components/TicketActions'

export const metadata: Metadata = { title: 'Boletos' }

export default async function TicketsDashboardPage() {
  const tickets = await api<Ticket[]>('/tickets')
  // Solo Manager y Admin pueden borrar registros
  const canDelete = hasRole(getSession()?.roles ?? [], ROLES.MANAGER)

  return (
    <>
      <PageHeader title="Boletos" description={`${tickets.length} boletos emitidos · Activo = vigente, Finalizado = el viaje ya terminó`} />

      <TableCard>
        <thead>
          <tr>
            <Th>Código</Th>
            <Th>Pasajero</Th>
            <Th>Ruta</Th>
            <Th>Salida</Th>
            <Th>Asiento</Th>
            <Th>Precio</Th>
            <Th>Comprador</Th>
            <Th>Estado</Th>
            <Th className="text-right">Acciones</Th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <tr key={ticket.ticketId}>
              <Td className="font-mono font-bold">{ticket.ticketCode}</Td>
              <Td>{ticket.ticketPassengerName}</Td>
              <Td className="whitespace-nowrap">
                {ticket.trip?.route?.routeOrigin} → {ticket.trip?.route?.routeDestination}
              </Td>
              <Td className="whitespace-nowrap">{ticket.trip ? formatDateTime(ticket.trip.tripDepartureAt) : '-'}</Td>
              <Td>{ticket.seat?.seatNumber ?? '-'}</Td>
              <Td>{formatMoney(ticket.ticketPrice)}</Td>
              <Td className="text-ink-500">{ticket.user?.userEmail ?? '-'}</Td>
              <Td>
                <div className="flex flex-wrap items-center gap-1.5">
                  <StatusChip status={ticket.ticketStatus} />
                  {ticket.ticketBoardedAt && <StatusChip status="VERIFIED" label="Abordó" />}
                </div>
              </Td>
              <Td>
                <TicketActions ticket={ticket} canDelete={canDelete} />
              </Td>
            </tr>
          ))}
          {tickets.length === 0 && (
            <tr>
              <Td colSpan={9} className="py-10 text-center text-ink-500">
                Todavía no se vende ningún boleto.
              </Td>
            </tr>
          )}
        </tbody>
      </TableCard>
    </>
  )
}
