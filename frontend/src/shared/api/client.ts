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

export const api = {
  async get<T>(path: string): Promise<T> {
    const response = await fetch(`/api${path}`)
    if (!response.ok) throw await toApiError(response)
    return response.json() as Promise<T>
  },
}
