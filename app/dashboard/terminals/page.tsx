import type { Metadata } from 'next'
import { LuBuilding2, LuMapPin, LuPhone, LuPlus } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Terminal } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import FormModal from '@/components/FormModal'
import createTerminal from '@/actions/terminals/create'
import TerminalForm from './_components/TerminalForm'
import TerminalActions from './_components/TerminalActions'

export const metadata: Metadata = { title: 'Terminales' }

export default async function TerminalsPage() {
  const terminals = await api<Terminal[]>('/terminals')

  return (
    <>
      <PageHeader
        title="Terminales"
        description="Sedes de la empresa. Cada manager y cada empleado se vincula a una terminal."
        action={
          <FormModal title="Nueva terminal" trigger={<><LuPlus /> Nueva terminal</>}>
            <TerminalForm action={createTerminal} />
          </FormModal>
        }
      />

      {terminals.length === 0 ? (
        <EmptyState icon={<LuBuilding2 />} title="Aún no hay terminales" description="Crea la primera con el botón de arriba." />
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {terminals.map((terminal) => (
            <article key={terminal.terminalId} className="flex flex-col rounded-3xl border border-sand-300 bg-white p-6 shadow-soft">
              <div className="flex items-start justify-between gap-3">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-100 text-2xl text-brand-700">
                  <LuBuilding2 />
                </span>
                <TerminalActions terminal={terminal} />
              </div>
              <h2 className="mt-4 text-lg font-bold">{terminal.terminalName}</h2>
              <p className="text-sm text-ink-500">
                {terminal.terminalCity}, {terminal.terminalState}
              </p>
              <div className="mt-4 space-y-1.5 text-sm text-ink-600">
                <p className="flex items-center gap-2"><LuMapPin className="shrink-0 text-ink-500" /> {terminal.terminalAddress ?? 'Dirección por definir'}</p>
                {terminal.terminalPhone && <p className="flex items-center gap-2"><LuPhone className="shrink-0 text-ink-500" /> {terminal.terminalPhone}</p>}
              </div>
              <div className="mt-5 flex gap-3 border-t border-dashed border-sand-300 pt-4 text-sm">
                <span className="rounded-full bg-sand-100 px-3 py-1 font-semibold">{terminal.managersCount ?? 0} managers</span>
                <span className="rounded-full bg-sand-100 px-3 py-1 font-semibold">{terminal.employeesCount ?? 0} empleados</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  )
}
