const MAX_SIZE = 3 * 1024 * 1024 // 3 MB, igual que el API
const TYPES = ['image/jpeg', 'image/png', 'image/webp']

/** Valida la foto del formulario y arma el FormData que espera el API (campo "photo"). */
export function buildPhotoForm(formData: FormData): { error: string } | { body: FormData } {
  const file = formData.get('photo')
  if (!file || typeof file === 'string' || file.size === 0) return { error: 'Selecciona una foto' }
  if (!TYPES.includes(file.type)) return { error: 'La foto debe ser JPG, PNG o WEBP' }
  if (file.size > MAX_SIZE) return { error: 'La foto no debe pesar más de 3 MB' }

  const body = new FormData()
  body.append('photo', file)
  return { body }
}
