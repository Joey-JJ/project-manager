import { ApiError } from './ApiError'

interface ProblemDetails {
  title?: string
  detail?: string
  errors?: Record<string, string[]>
}

// The API names fields as in C# ("Name"), while requests and forms use "name"
function toFieldErrors(errors: Record<string, string[]> = {}) {
  return Object.fromEntries(
    Object.entries(errors).map(([field, messages]) => [
      field.replace(/(^|\.)[A-Z]/g, (start) => start.toLowerCase()),
      messages,
    ]),
  )
}

async function toApiError(response: Response) {
  // The body isn't ProblemDetails when the API itself can't be reached, for example
  const problem: ProblemDetails = await response.json().catch(() => ({}))
  const message = problem.detail ?? problem.title ?? `Request failed (${response.status})`
  return new ApiError(response.status, message, toFieldErrors(problem.errors))
}

async function send(method: string, path: string, body?: unknown) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  if (!response.ok) throw await toApiError(response)
  // Commands without a result answer 204, which has no body
  return response.status === 204 ? undefined : response.json()
}

export const api = {
  get: <T>(path: string) => send('GET', path) as Promise<T>,
  post: <T = void>(path: string, body: unknown) => send('POST', path, body) as Promise<T>,
  put: <T = void>(path: string, body: unknown) => send('PUT', path, body) as Promise<T>,
  patch: <T = void>(path: string, body: unknown) => send('PATCH', path, body) as Promise<T>,
  delete: <T = void>(path: string) => send('DELETE', path) as Promise<T>,
}
