import api from './api'

export async function exchangeCodeForTokens(code: string): Promise<{ access_token: string; refresh_token: string }> {
  const { data } = await api.post('/home/getAllToken', { code })
  return data
}

export async function refreshAccessToken(refreshToken: string): Promise<string> {
  const { data } = await api.get('/home/getToken', { params: { refreshToken } })
  return data
}
