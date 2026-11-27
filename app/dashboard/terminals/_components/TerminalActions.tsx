'use client'
import { LuPencil, LuTrash2 } from 'react-icons/lu'
import { Terminal } from '@/entities'
import FormModal from '@/components/FormModal'
import ConfirmButton from '@/components/ConfirmButton'
import updateTerminal from '@/actions/terminals/update'
import deleteTerminal from '@/actions/terminals/delete'
import TerminalForm from './TerminalForm'

export default function TerminalActions({ terminal }: { terminal: Terminal }) {
  return (
    <div className="flex items-center gap-2">
      <FormModal title="Editar terminal" trigger={<LuPencil />} triggerColor="default" triggerVariant="flat" iconOnly triggerLabel="Editar terminal">
        <TerminalForm action={updateTerminal.bind(null, terminal.terminalId)} terminal={terminal} />
      </FormModal>
      <ConfirmButton
        action={deleteTerminal.bind(null, terminal.terminalId)}
        label={<LuTrash2 />}
        iconOnly
        ariaLabel="Eliminar terminal"
        title="Eliminar terminal"
        message={`Se eliminará ${terminal.terminalName}. Sus managers y empleados se quedarán sin terminal asignada (no se borran).`}
        confirmLabel="Eliminar"
      />
    </div>
  )
}
