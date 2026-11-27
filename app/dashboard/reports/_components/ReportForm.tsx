'use client'
import { Button, Textarea } from '@nextui-org/react'
import { Report } from '@/entities'
import createReport from '@/actions/reports/create'
import updateReport from '@/actions/reports/update'
import { useActionForm } from '@/helpers/useActionForm'

// Crea el reporte de hoy o edita el que ya se envió (mientras nadie lo haya revisado)
export default function ReportForm({ report }: { report?: Report }) {
  const action = report ? updateReport.bind(null, report.reportId) : createReport
  const { pending, error, onSubmit } = useActionForm(action)

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Textarea
        name="reportSummary"
        label="¿Qué hiciste hoy?"
        placeholder="Describe tus actividades del día: turnos, ventas atendidas, abordajes, apoyo a clientes..."
        defaultValue={report?.reportSummary}
        isRequired
        minRows={4}
        minLength={10}
        maxLength={2000}
      />
      <Textarea
        name="reportIncidents"
        label="Incidentes (opcional)"
        placeholder="Retrasos, quejas, fallas del sistema, cualquier cosa fuera de lo normal"
        defaultValue={report?.reportIncidents ?? ''}
        minRows={2}
        maxLength={2000}
      />
      <p className="text-xs text-ink-500">
        Los pasajeros abordados y las identidades revisadas del día se suman automáticamente al enviar.
      </p>
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="primary" radius="full" isLoading={pending} className="font-semibold">
        {report ? 'Guardar cambios' : 'Enviar reporte de hoy'}
      </Button>
    </form>
  )
}
