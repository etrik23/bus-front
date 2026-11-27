import type { Metadata } from 'next'
import { LuClipboardCheck } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Report } from '@/entities'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import ReportCard from '@/components/ReportCard'
import ReviewReport from '../_components/ReviewReport'

export const metadata: Metadata = { title: 'Reportes del equipo' }

export default async function TeamReportsPage() {
  const reports = await api<Report[]>('/reports/team')
  const pending = reports.filter((report) => report.reportStatus === 'SUBMITTED').length

  return (
    <>
      <PageHeader
        title="Reportes del equipo"
        description={
          reports.length > 0
            ? `${pending} pendientes de revisión · ${reports.length} en total`
            : 'Los reportes de los empleados de tu terminal aparecerán aquí.'
        }
      />

      {reports.length === 0 ? (
        <EmptyState
          icon={<LuClipboardCheck />}
          title="Todavía no hay reportes"
          description="Verás los reportes de los empleados de tu terminal. Si eres manager, revisa en Mi perfil que tengas una terminal asignada."
        />
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {reports.map((report) => (
            <ReportCard
              key={report.reportId}
              report={report}
              showAuthor
              footer={report.reportStatus === 'SUBMITTED' ? <ReviewReport report={report} /> : undefined}
            />
          ))}
        </div>
      )}
    </>
  )
}
