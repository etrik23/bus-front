'use client'
import { Button, Input } from '@nextui-org/react'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { Ticket } from '@/entities'
import updateTicket from '@/actions/tickets/update'
import cancelTicket from '@/actions/tickets/cancel'
import deleteTicket from '@/actions/tickets/delete'
import { useActionForm } from '@/helpers/useActionForm'
import FormModal, { useModalClose } from '@/components/FormModal'
import ConfirmButton from '@/components/ConfirmButton'

function EditNameForm({ ticket }: { ticket: Ticket }) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(updateTicket.bind(null, ticket.ticketId), {
    onSuccess: () => close?.(),
  })
  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Input name="ticketPassengerName" label="Nombre del pasajero" defaultValue={ticket.ticketPassengerName} isRequired maxLength={100} />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" fullWidth isLoading={pending} className="font-semibold">
        Guardar
      </Button>
    </form>
  )
}

export default function TicketActions({ ticket, canDelete }: { ticket: Ticket; canDelete: boolean }) {
  const departed = ticket.trip ? new Date(ticket.trip.tripDepartureAt) <= new Date() : true
  const active = ticket.ticketStatus === 'ACTIVE'

  return (
    <div className="flex items-center justify-end gap-2">
      {active && (
        <FormModal
          title={`Boleto ${ticket.ticketCode}`}
          description="Corrige el nombre del pasajero."
          trigger={<LuPencil />}
          triggerColor="default"
          triggerVariant="flat"
          iconOnly
          triggerLabel="Editar pasajero"
          size="md"
        >
          <EditNameForm ticket={ticket} />
        </FormModal>
      )}
      {active && !departed && !ticket.ticketBoardedAt && (
        <ConfirmButton
          action={cancelTicket.bind(null, ticket.ticketId)}
          label="Cancelar"
          title="Cancelar boleto"
          message={`Se cancelará el boleto ${ticket.ticketCode} y el asiento quedará libre otra vez.`}
          confirmLabel="Cancelar boleto"
        />
      )}
      {canDelete && (
        <ConfirmButton
          action={deleteTicket.bind(null, ticket.ticketId)}
          label={<LuTrash2 />}
          iconOnly
          ariaLabel="Eliminar boleto"
          title="Eliminar boleto"
          message={`Se borrará el registro del boleto ${ticket.ticketCode}${ticket.ticketStatus === 'ACTIVE' ? ' y su asiento quedará libre' : ''}. Esta acción no se puede deshacer.`}
          confirmLabel="Eliminar"
        />
      )}
    </div>
  )
}
