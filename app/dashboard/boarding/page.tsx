import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import BoardingPanel from './_components/BoardingPanel'

export const metadata: Metadata = { title: 'Abordaje' }

export default function BoardingPage() {
  return (
    <>
      <PageHeader title="Abordaje" description="Valida el boleto de cada pasajero al subir al autobús. Cada validación cuenta en tu reporte del día." />
      <BoardingPanel />
    </>
  )
}
