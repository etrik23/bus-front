import { ReactNode } from 'react'
import { LuBuilding2, LuShieldCheck, LuTicket } from 'react-icons/lu'
import { Report } from '@/entities'
import { formatDateTime, formatDay } from '@/helpers/format'
import StatusChip from './StatusChip'

interface ReportCardProps {
  report: Report
  /** En la vista del equipo se muestra quién lo escribió */
  showAuthor?: boolean
  footer?: ReactNode
}

export default function ReportCard({ report, showAuthor = false, footer }: ReportCardProps) {
  return (
    <article className="rounded-3xl border border-sand-300 bg-white p-6 shadow-soft">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          {showAuthor && report.author && (
            <p className="font-bold">
              {report.author.userFullName}
              <span className="ml-2 text-xs font-semibold text-brand-700">
                {report.reportAuthorRole === 'Manager' ? 'Manager' : 'Empleado'}
              </span>
            </p>
          )}
          <p className="font-display text-lg font-bold capitalize">{formatDay(`${report.reportDate}T12:00:00-06:00`)}</p>
          {report.terminal && (
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-ink-500">
              <LuBuilding2 /> {report.terminal.terminalName}
            </p>
          )}
        </div>
        <StatusChip status={report.reportStatus} />
      </div>

      <div className="mt-4 flex flex-wrap gap-2 text-sm">
        <span className="flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 font-semibold">
          <LuTicket className="text-brand-600" /> {report.reportTicketsBoarded} pasajeros abordados
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-sand-100 px-3 py-1 font-semibold">
          <LuShieldCheck className="text-brand-600" /> {report.reportIdentitiesReviewed} identidades revisadas
        </span>
      </div>

      <h3 className="mt-5 text-xs font-semibold uppercase tracking-wider text-ink-500">Actividades del día</h3>
      <p className="mt-1 whitespace-pre-line text-ink-700">{report.reportSummary}</p>

      {report.reportIncidents && (
        <>
          <h3 className="mt-4 text-xs font-semibold uppercase tracking-wider text-amber-700">Incidentes</h3>
          <p className="mt-1 whitespace-pre-line text-ink-700">{report.reportIncidents}</p>
        </>
      )}

      {report.reportReviewNote && (
        <p className="mt-4 rounded-xl bg-teal-50 p-3 text-sm text-teal-800">
          <b>Comentario del revisor:</b> {report.reportReviewNote}
          {report.reportReviewedAt && <span className="block text-xs opacity-70">{formatDateTime(report.reportReviewedAt)}</span>}
        </p>
      )}

      {footer && <div className="mt-5 flex justify-end border-t border-dashed border-sand-300 pt-4">{footer}</div>}
    </article>
  )
}
