import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import api from '../utils/api'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    const stored = localStorage.getItem('auth')
    if (stored) {
      const { user: u, token } = JSON.parse(stored)
      setUser(u)
      api.setToken(token)
    }
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    localStorage.setItem('theme', theme)
  }, [theme])

  const login = async (email, password) => {
    const { data } = await api.post('/auth/login', { email, password })
    setUser(data.user)
    api.setToken(data.token)
    localStorage.setItem('auth', JSON.stringify({ user: data.user, token: data.token }))
  }

  const register = async (payload) => {
    const { data } = await api.post('/auth/register', payload)
    setUser(data.user)
    api.setToken(data.token)
    localStorage.setItem('auth', JSON.stringify({ user: data.user, token: data.token }))
  }

  const logout = () => {
    setUser(null)
    api.setToken(null)
    localStorage.removeItem('auth')
  }

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const value = useMemo(() => ({ user, login, register, logout, toggleTheme, theme }), [user, theme])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  return useContext(AuthContext)
}


