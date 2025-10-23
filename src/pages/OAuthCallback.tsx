import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { exchangeCodeForTokens } from '../services/authApi'

export default function OAuthCallback(){
  const [search] = useSearchParams()
  const [error, setError] = useState<string>('')
  const navigate = useNavigate()

  useEffect(() => {
    const code = search.get('code')
    if (!code) {
      setError('Missing code')
      return
    }
    (async () => {
      try {
        const tokens = await exchangeCodeForTokens(code)
        if (tokens?.access_token) localStorage.setItem('access_token', tokens.access_token)
        if (tokens?.refresh_token) localStorage.setItem('refresh_token', tokens.refresh_token)
        navigate('/')
      } catch (e) {
        setError('Login failed')
      }
    })()
  }, [search, navigate])

  return <p>{error || 'Signing in...'}</p>
}
