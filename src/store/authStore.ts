import { create } from 'zustand'
import type { User } from '../types'
import { authApi } from '../utils/api'

interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  error: string | null

  // Actions
  login: (email: string, password: string) => Promise<void>
  register: (name: string, email: string, password: string) => Promise<void>
  logout: () => void
  fetchUser: () => Promise<void>
  setUser: (user: User, token: string) => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  loading: false,
  error: null,

  login: async (email, password) => {
    set({ loading: true, error: null })
    try {
      const response = await authApi.login({ email, password })
      const token = response.accessToken || response.token
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(response.user))
      set({
        user: response.user,
        token: token,
        isAuthenticated: true,
        loading: false,
        error: null,
      })
    } catch (error: any) {
      set({
        loading: false,
        error: error.response?.data?.error || 'Erro ao fazer login',
      })
      throw error
    }
  },

  register: async (name, email, password) => {
    set({ loading: true, error: null })
    try {
      const response = await authApi.register({ name, email, password })
      const token = response.accessToken || response.token
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(response.user))
      set({
        user: response.user,
        token: token,
        isAuthenticated: true,
        loading: false,
        error: null,
      })
    } catch (error: any) {
      set({
        loading: false,
        error: error.response?.data?.error || 'Erro ao registrar',
      })
      throw error
    }
  },

  logout: () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    set({
      user: null,
      token: null,
      isAuthenticated: false,
      error: null,
    })
  },

  fetchUser: async () => {
    set({ loading: true, error: null })
    try {
      const response = await authApi.getCurrentUser()
      set({
        user: response.data.user,
        isAuthenticated: true,
        loading: false,
        error: null,
      })
    } catch (error: any) {
      set({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: error.response?.data?.error || 'Erro ao carregar usuário',
      })
    }
  },

  setUser: (user, token) => {
    localStorage.setItem('token', token)
    localStorage.setItem('user', JSON.stringify(user))
    set({
      user,
      token,
      isAuthenticated: true,
      error: null,
    })
  },
}))
