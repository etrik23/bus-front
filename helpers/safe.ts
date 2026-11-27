import { ApiError } from './api'
import { ActionResult } from './result'

function isRedirect(error: unknown) {
  const digest = (error as { digest?: unknown })?.digest
  return typeof digest === 'string' && digest.startsWith('NEXT_REDIRECT')
}

/**
 * Envuelve una server action: convierte los errores del API en un resultado
 * que el formulario puede mostrar, sin tronar la página.
 */
export async function safe<T = void>(
  fn: () => Promise<T>,
  message?: string,
): Promise<ActionResult<T>> {
  try {
    return { ok: true, data: await fn(), message }
  } catch (error) {
    if (isRedirect(error)) throw error // redirect() funciona lanzando un error especial
    if (error instanceof ApiError) {
      return { ok: false, message: error.message, status: error.status }
    }
    console.error(error)
    return { ok: false, message: 'No se pudo conectar con el servidor' }
  }
}
