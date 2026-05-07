// User
export interface User {
  id: string
  email: string
  name: string
  createdAt: string
}

// Auth
export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterCredentials {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

// Deck
export interface Deck {
  id: string
  name: string
  description?: string
  icon?: string
  color?: string
  cardCount: number
  createdAt: string
  updatedAt: string
  userId?: string
}

// Card
export interface Card {
  id: string
  deckId: string
  front: string
  back: string
  imageUrl?: string
  audioUrl?: string
  type: 'text' | 'image' | 'audio' | 'mixed'
  order: number
  createdAt: string
  updatedAt: string
  stats?: {
    correct?: number
    incorrect?: number
    due?: number
    lastReviewed?: string
  }
}

// Card Study Stats
export interface CardStats {
  correct: number
  incorrect: number
  due: number
  lastReviewed: string
}

// API Response
export interface ApiResponse<T> {
  data: T
  message?: string
  error?: string
}

// Progress
export interface DeckProgress {
  deckId: string
  correct: number
  incorrect: number
  due: number
  total: number
  percentage: number
}
