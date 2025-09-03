import axios from 'axios'

const instance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
})

let token = null

instance.interceptors.request.use((config) => {
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default {
  setToken: (t) => {
    token = t
  },
  get: (...args) => instance.get(...args),
  post: (...args) => instance.post(...args),
  put: (...args) => instance.put(...args),
  delete: (...args) => instance.delete(...args),
}


