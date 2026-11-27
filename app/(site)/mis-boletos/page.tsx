import type { Metadata } from 'next'
import Link from 'next/link'
import { LuTicket } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Ticket } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import TicketCard from './_components/TicketCard'

export const metadata: Metadata = { title: 'Mis boletos' }

type SearchParams = { [key: string]: string | string[] | undefined }

export default async function MyTicketsPage({ searchParams }: { searchParams: SearchParams }) {
  const tickets = await api<Ticket[]>('/tickets/my')

  // Solo Activo (vigente) y Finalizado (el viaje ya terminó). Los cancelados no se muestran.
  const active = tickets.filter((ticket) => ticket.ticketStatus === 'ACTIVE')
  const finished = tickets.filter((ticket) => ticket.ticketStatus === 'COMPLETED')

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <PageHeader title="Mis boletos" description="Muestra el código de tu boleto al abordar." />

      {searchParams.nuevo === '1' && (
        <p className="mb-6 rounded-2xl bg-teal-50 p-4 font-semibold text-teal-800" role="status">
          ¡Compra confirmada! Aquí están tus boletos. Buen viaje.
        </p>
      )}

      {active.length + finished.length === 0 ? (
        <EmptyState
          icon={<LuTicket />}
          title="Todavía no tienes boletos"
          description="Cuando compres un viaje aparecerá aquí."
          action={
            <Link href="/viajes" className="rounded-full bg-brand-600 px-6 py-2.5 font-semibold text-white hover:bg-brand-700">
              Buscar viajes
            </Link>
          }
        />
      ) : (
        <div className="space-y-10">
          {active.length > 0 && (
            <section>
              <h2 className="mb-4 text-lg font-bold">Activos</h2>
              <div className="space-y-5">
                {active.map((ticket) => (
                  <TicketCard key={ticket.ticketId} ticket={ticket} />
                ))}
              </div>
            </section>
          )}
          {finished.length > 0 && (
            <section>
              <h2 className="mb-4 text-lg font-bold text-ink-600">Finalizados</h2>
              <div className="space-y-5">
                {finished.map((ticket) => (
                  <TicketCard key={ticket.ticketId} ticket={ticket} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
