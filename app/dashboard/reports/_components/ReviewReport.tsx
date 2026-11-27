'use client'
import { Button, Textarea } from '@nextui-org/react'
import { LuCheck } from 'react-icons/lu'
import { Report } from '@/entities'
import reviewReport from '@/actions/reports/review'
import { useActionForm } from '@/helpers/useActionForm'
import FormModal, { useModalClose } from '@/components/FormModal'

function ReviewForm({ reportId }: { reportId: string }) {
  const close = useModalClose()
  const { pending, error, onSubmit } = useActionForm(reviewReport.bind(null, reportId), { onSuccess: () => close?.() })

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <Textarea name="reviewNote" label="Comentario (opcional)" placeholder="Observaciones para quien escribió el reporte" minRows={3} maxLength={500} />
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-danger" role="alert">
          {error}
        </p>
      )}
      <Button type="submit" color="success" radius="full" fullWidth isLoading={pending} className="font-semibold">
        Marcar como revisado
      </Button>
    </form>
  )
}

export default function ReviewReport({ report }: { report: Report }) {
  return (
    <FormModal
      title="Revisar reporte"
      description={`${report.author?.userFullName ?? ''} · ${report.reportDate}`}
      trigger={<><LuCheck /> Revisar</>}
      triggerColor="success"
      size="md"
    >
      <ReviewForm reportId={report.reportId} />
    </FormModal>
  )
}
