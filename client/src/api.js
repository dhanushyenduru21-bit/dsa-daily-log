// axios instance with baseURL pointing to the backend
// adds the token from localStorage to every authorized request
import axios from 'axios'

export const api = axios.create({
  baseURL: 'http://localhost:5001/api',
})

// intercept every request: append Bearer token if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api