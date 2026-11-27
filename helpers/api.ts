import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { API_URL, TOKEN_NAME } from '@/constants'

export class ApiError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

interface ApiOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE'
  body?: unknown
  formData?: FormData
  /** false = no manda el token (datos públicos) */
  auth?: boolean
  /** Si se indica, la respuesta se cachea (solo para datos públicos que cambian poco) */
  revalidate?: number
  tags?: string[]
}

export async function readErrorMessage(response: Response) {
  try {
    const data = await response.json()
    // Nest manda { message: string | string[] }
    return Array.isArray(data.message) ? data.message.join('. ') : String(data.message)
  } catch {
    return `Error ${response.status}`
  }
}

/** Cliente del API de NestJS. Solo se usa en el servidor. */
export async function api<T = void>(path: string, options: ApiOptions = {}): Promise<T> {
  const { method = 'GET', body, formData, auth = true, revalidate, tags } = options

  const headers: Record<string, string> = {}
  const token = cookies().get(TOKEN_NAME)?.value
  if (auth && token) headers.Authorization = `Bearer ${token}`

  let payload: BodyInit | undefined
  if (formData) {
    payload = formData
  } else if (body !== undefined) {
    headers['Content-Type'] = 'application/json'
    payload = JSON.stringify(body)
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: payload,
    ...(revalidate !== undefined || tags
      ? { next: { revalidate, tags } }
      : { cache: 'no-store' as const }),
  })

  if (!response.ok) {
    // Token vencido o inválido: volver a iniciar sesión
    if (response.status === 401 && auth && token) redirect('/login?expired=1')
    throw new ApiError(response.status, await readErrorMessage(response))
  }

  const text = await response.text()
  return (text ? JSON.parse(text) : undefined) as T
}
