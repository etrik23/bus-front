// Solo el servidor de Next usa esta URL (server components, server actions y route handlers).
export const API_URL = process.env.API_URL ?? 'http://127.0.0.1:4000'

// Nombre de la cookie de sesión. Es el mismo que usa el API.
export const TOKEN_NAME = 'auth_for_bus'

export const COOKIE_SECURE = process.env.COOKIE_SECURE === 'true'
export const SESSION_MAX_AGE = 60 * 60 * 24 // 1 día, igual que el token del API

// Máximo de asientos por compra (igual que MAX_SEATS_PER_ORDER del API)
export const MAX_SEATS = 5
