import { NextResponse } from 'next/server'
import { API_URL } from '@/constants'

export const dynamic = 'force-dynamic'

// El mapa de asientos es público. El navegador consulta esta ruta cada pocos segundos
// para ver los asientos que otras personas van apartando.
export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const response = await fetch(`${API_URL}/seats/trip/${encodeURIComponent(params.id)}`, {
      cache: 'no-store',
    })
    const data = await response.json().catch(() => null)
    return NextResponse.json(data, { status: response.status })
  } catch {
    return NextResponse.json({ message: 'No se pudo conectar con el servidor' }, { status: 502 })
  }
}
