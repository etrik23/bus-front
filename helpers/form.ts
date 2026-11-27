// Utilidades para leer un FormData
export const str = (formData: FormData, key: string) => String(formData.get(key) ?? '').trim()

export const num = (formData: FormData, key: string) => Number(formData.get(key))

/** Regresa undefined si el campo viene vacío (el API rechaza campos vacíos opcionales). */
export const optional = (formData: FormData, key: string) => str(formData, key) || undefined

export const optionalNum = (formData: FormData, key: string) => {
  const value = str(formData, key)
  return value === '' ? undefined : Number(value)
}
