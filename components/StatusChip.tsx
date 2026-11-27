import { Chip } from '@nextui-org/react'

type ChipColor = 'default' | 'primary' | 'secondary' | 'success' | 'warning' | 'danger'

const STATUS: Record<string, { label: string; color: ChipColor }> = {
  // viajes: Programado -> Activo (en camino) -> Finalizado
  SCHEDULED: { label: 'Programado', color: 'secondary' },
  ACTIVE: { label: 'Activo', color: 'success' },
  COMPLETED: { label: 'Finalizado', color: 'default' },
  CANCELLED: { label: 'Cancelado', color: 'danger' },
  // reportes
  SUBMITTED: { label: 'Pendiente de revisión', color: 'warning' },
  REVIEWED: { label: 'Revisado', color: 'success' },
  // identidad
  NONE: { label: 'Sin verificar', color: 'default' },
  PENDING: { label: 'En revisión', color: 'warning' },
  VERIFIED: { label: 'Verificada', color: 'success' },
  REJECTED: { label: 'Rechazada', color: 'danger' },
}

export default function StatusChip({ status, label }: { status: string; label?: string }) {
  const info = STATUS[status] ?? { label: status, color: 'default' as ChipColor }
  return (
    <Chip size="sm" variant="flat" color={info.color} classNames={{ content: 'font-semibold' }}>
      {label ?? info.label}
    </Chip>
  )
}
