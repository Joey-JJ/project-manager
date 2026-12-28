/** The page to open after logging in. Only accepts pages within this app, because anyone can craft a URL. */
export function getReturnTo(searchParams: URLSearchParams) {
  const value = searchParams.get('returnTo')
  if (!value?.startsWith('/') || !URL.canParse(value, window.location.origin)) return '/'

  const url = new URL(value, window.location.origin)
  const path = url.pathname + url.search + url.hash
  return url.origin === window.location.origin && !path.startsWith('//') ? path : '/'
}
