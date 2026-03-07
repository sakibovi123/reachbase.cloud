/**
 * Base URL for the Express backend.
 * In dev this is http://localhost:3003, in prod it's your deployed server URL.
 */
export const API_URL =
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3003'

/**
 * Fetch wrapper that prefixes the Express backend URL
 * and forwards credentials (cookies for Clerk auth).
 */
export async function apiFetch(
  path: string,
  init?: RequestInit
): Promise<Response> {
  // Dynamically import Clerk's client-side auth to get the token
  let authHeader: Record<string, string> = {}
  try {
    const clerk = window.Clerk
    if (clerk) {
      const token = await clerk.session?.getToken()
      if (token) {
        authHeader = { Authorization: `Bearer ${token}` }
      }
    }
  } catch {
    // Running server-side or Clerk not loaded — skip
  }

  return fetch(`${API_URL}${path}`, {
    ...init,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...authHeader,
      ...init?.headers,
    },
  })
}
