export const api = {
  async get<T>(path: string): Promise<T> {
    const response = await fetch(`/api${path}`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response.json() as Promise<T>
  },
}
