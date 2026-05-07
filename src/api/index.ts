import { z } from 'zod'
import { fileUploadApi } from './fileUpload'

// Auth schemas
export const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

export const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Senha deve ter no mínimo 6 caracteres'),
})

// Deck schemas
export const deckSchema = z.object({
  name: z.string().min(1, 'Nome obrigatório'),
  description: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
})

// Card schemas
export const cardSchema = z.object({
  front: z.string().min(1, 'Frente obrigatória'),
  back: z.string().min(1, 'Costa obrigatória'),
  imageUrl: z.string().optional(),
  audioUrl: z.string().optional(),
  type: z.enum(['text', 'image', 'audio', 'mixed']).optional(),
})

export const fileUploadSchema = fileUploadApi
