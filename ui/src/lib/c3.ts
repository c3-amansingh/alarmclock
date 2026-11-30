function apiPrefix(): string {
  const m = document.cookie.match(/(?:^|;\s*)c3AppUrlPrefix=([^;]+)/)
  if (m) return `${location.origin}/${decodeURIComponent(m[1]).replace(/^\/+|\/+$/g, '')}/`
  return (document.baseURI || location.href).replace(/#.*$/, '').replace(/[^/]*$/, '')
}
async function post<T>(type: string, action: string, args: unknown): Promise<T> {
  const res = await fetch(`${apiPrefix()}api/8/${type}/${action}`, {
    method: 'POST', credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(args),
  })
  if (!res.ok) throw new Error(`${type}.${action} HTTP ${res.status}`)
  return res.json()
}
export const c3Read = <T,>(type: string, action: string, spec?: object): Promise<T> =>
  post<T>(type, action, spec === undefined ? [type] : [type, spec])
export const c3Write = <T,>(type: string, action: string, obj: object): Promise<T> =>
  post<T>(type, action, [obj])
export interface FetchResult<T> { type: string; objs: T[]; count: number; hasMore: boolean }
