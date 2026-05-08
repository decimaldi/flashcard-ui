import axios from 'axios'
import type { ApiResponse, Deck, Card, User } from '../types'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor - add auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Response interceptor - handle errors and auth
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth APIs
export const authApi = {
  login: async (credentials: { email: string; password: string }) => {
    const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/login', credentials)
    return response.data
  },

  register: async (data: { name: string; email: string; password: string }) => {
    const response = await api.post<ApiResponse<{ user: User; token: string }>>('/auth/register', data)
    return response.data
  },

  getCurrentUser: async () => {
    const response = await api.get<ApiResponse<User>>('/auth/me')
    return response.data
  },
}

// Deck APIs
export const deckApi = {
  getDecks: async () => {
    const response = await api.get<ApiResponse<Deck[]>>('/decks')
    return response.data
  },

  getDeck: async (deckId: string) => {
    const response = await api.get<ApiResponse<Deck>>(`/decks/${deckId}`)
    return response.data
  },

  createDeck: async (data: { name: string; description?: string; icon?: string; color?: string }) => {
    const response = await api.post<ApiResponse<Deck>>('/decks', data)
    return response.data
  },

  updateDeck: async (deckId: string, data: Partial<Deck>) => {
    const response = await api.put<ApiResponse<Deck>>(`/decks/${deckId}`, data)
    return response.data
  },

  deleteDeck: async (deckId: string) => {
    const response = await api.delete<ApiResponse<void>>(`/decks/${deckId}`)
    return response.data
  },
}

// Card APIs
export const cardApi = {
  getCards: async (deckId: string) => {
    const response = await api.get<ApiResponse<Card[]>>(`/decks/${deckId}/cards`)
    return response.data
  },

  getCard: async (cardId: string) => {
    const response = await api.get<ApiResponse<Card>>(`/cards/${cardId}`)
    return response.data
  },

  createCard: async (deckId: string, data: {
    front: string
    back: string
    imageUrl?: string
    audioUrl?: string
    type: 'text' | 'image' | 'audio' | 'mixed'
  }) => {
    const response = await api.post<ApiResponse<Card>>(`/decks/${deckId}/cards`, data)
    return response.data
  },

  updateCard: async (cardId: string, data: Partial<Card>) => {
    const response = await api.put<ApiResponse<Card>>(`/cards/${cardId}`, data)
    return response.data
  },

  deleteCard: async (cardId: string) => {
    const response = await api.delete<ApiResponse<void>>(`/cards/${cardId}`)
    return response.data
  },

  updateCardStats: async (cardId: string, data: { correct?: boolean }) => {
    const response = await api.patch<ApiResponse<Card>>(`/cards/${cardId}/stats`, data)
    return response.data
  },
}

export default api
