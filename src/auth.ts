export function getLoginUrl() {
  const envBase = import.meta.env.VITE_KEYCLOAK_BASE as string | undefined
  const base = 'http://keycloak:8080'
  const realm = import.meta.env.VITE_KEYCLOAK_REALM || 'bus_ticket'
  const clientId = import.meta.env.VITE_KEYCLOAK_CLIENT_ID || 'bus_ticket'
  const redirectUri = import.meta.env.VITE_OAUTH_REDIRECT_URI || 'http://localhost:5173/login/oauth2/code/bus_ticket'
  const url = new URL(`${base}/realms/${realm}/protocol/openid-connect/auth`)
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('scope', 'openid profile email')
  return url.toString()
}

export function logout() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
  window.location.href = '/'
}
