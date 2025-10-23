import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8081',
})

// Attach bearer token if present in localStorage
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token')
  if (token) {
    config.headers = config.headers || {}
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error?.response?.status
    if (status === 401 || status === 403) {
      try { localStorage.removeItem('access_token') } catch {}
      const base = api.defaults.baseURL || ''
      window.location.href = `${base}/oauth2/authorization/bus_ticket`
      return
    }
    return Promise.reject(error)
  }
)
