import type { Metadata } from 'next'
import { LuClipboardList } from 'react-icons/lu'
import { api } from '@/helpers/api'
import { Report } from '@/entities'
import { todayInput } from '@/helpers/format'
import PageHeader from '@/components/PageHeader'
import EmptyState from '@/components/EmptyState'
import ReportCard from '@/components/ReportCard'
import ReportForm from './_components/ReportForm'

export const metadata: Metadata = { title: 'Mis reportes' }

export default async function MyReportsPage() {
  const reports = await api<Report[]>('/reports/my')
  const today = todayInput()
  const todayReport = reports.find((report) => report.reportDate === today)
  const history = reports.filter((report) => report.reportDate !== today)

  return (
    <>
      <PageHeader title="Mis reportes" description="Cuenta qué hiciste en tu jornada. Tu manager (o el administrador) lo revisa." />

      <section className="mb-10 rounded-3xl border border-sand-300 bg-white p-6 shadow-soft sm:p-8">
        <h2 className="mb-5 text-lg font-bold">Reporte de hoy</h2>
        {todayReport?.reportStatus === 'REVIEWED' ? (
          <ReportCard report={todayReport} />
        ) : (
          <ReportForm report={todayReport} />
        )}
      </section>

      <h2 className="mb-4 text-lg font-bold">Historial</h2>
      {history.length === 0 ? (
        <EmptyState icon={<LuClipboardList />} title="Aún no tienes reportes anteriores" description="Aquí aparecerán los reportes de tus días anteriores." />
      ) : (
        <div className="grid gap-5 xl:grid-cols-2">
          {history.map((report) => (
            <ReportCard key={report.reportId} report={report} />
          ))}
        </div>
      )}
    </>
  )
}
