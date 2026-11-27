// Lo que regresan todas las server actions al cliente
export type ActionResult<T = void> =
  | { ok: true; data: T; message?: string }
  | { ok: false; message: string; status?: number }
