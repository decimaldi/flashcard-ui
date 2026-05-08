import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, Upload } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useAuth } from '../context/AuthContext'
import { useDecks } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import { cardApi } from '../utils/api'
import { uploadAudio } from '../api/fileUpload'
import type { Card } from '../types'

const cardSchema = z.object({
  front: z.string().min(1, 'Frente obrigatória'),
  back: z.string().min(1, 'Costa obrigatória'),
  type: z.enum(['text', 'image', 'audio', 'mixed']).default('text'),
})

type CardFormData = z.infer<typeof cardSchema>

export default function CreateCard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { deckId } = useParams<{ deckId: string }>()
  const { decks, loading: decksLoading } = useDecks()
  const { fetchCards } = useCards(deckId || '')
  const deck = decks.find((d) => d.id === deckId)

  const [selectedType, setSelectedType] = useState<'text' | 'image' | 'audio' | 'mixed'>('text')
  const [uploading, setUploading] = useState(false)
  const [audioFile, setAudioFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CardFormData>({
    resolver: zodResolver(cardSchema),
    defaultValues: {
      front: '',
      back: '',
      type: 'text',
    },
  })

  const handleAudioUpload = async (file: File) => {
    setUploading(true)
    try {
      const response = await uploadAudio(file)
      setAudioUrl(response.data.url)
    } catch (error) {
      console.error('Error uploading audio:', error)
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (data: CardFormData) => {
    if (!deckId) return

    try {
      const cardData: any = {
        front: data.front,
        back: data.back,
        type: data.type,
      }

      if (audioUrl) {
        cardData.audioUrl = audioUrl
      }

      const response = await cardApi.createCard(deckId, cardData)
      await fetchCards()
      navigate(`/decks/${deckId}`)
    } catch (error) {
      console.error('Error creating card:', error)
    }
  }

  if (decksLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Carregando...</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(`/decks/${deckId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {deck?.name}
          </h1>
          <p className="text-gray-600">Criar novo card</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Card Type Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tipo de Card
          </label>
          <div className="flex gap-4">
            {['text', 'image', 'audio', 'mixed'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type as any)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  selectedType === type
                    ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Front */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Frente (Pergunta)
          </label>
          <textarea
            {...register('front')}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="Ex: O que é um flashcard?"
          />
          {errors.front && (
            <p className="text-red-500 text-sm mt-1">{errors.front.message}</p>
          )}
        </div>

        {/* Back */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Costa (Resposta)
          </label>
          <textarea
            {...register('back')}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="Ex: Um cartão de estudo usado para memorização..."
          />
          {errors.back && (
            <p className="text-red-500 text-sm mt-1">{errors.back.message}</p>
          )}
        </div>

        {/* Audio Upload */}
        {selectedType === 'audio' || selectedType === 'mixed' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Áudio (Opcional)
            </label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
              {audioUrl ? (
                <div>
                  <p className="text-green-600 font-medium">Áudio carregado!</p>
                  <p className="text-sm text-gray-500 mt-1">{audioFile?.name}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setAudioUrl(null)
                      setAudioFile(null)
                    }}
                    className="mt-4 text-sm text-red-600 hover:text-red-700"
                  >
                    Remover áudio
                  </button>
                </div>
              ) : (
                <label className="cursor-pointer">
                  <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
                  <p className="text-gray-600">
                    Clique para fazer upload de áudio
                  </p>
                  <p className="text-sm text-gray-400 mt-1">
                    MP3, WAV, OGG, M4A
                  </p>
                  <input
                    type="file"
                    accept="audio/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0]
                      if (file) {
                        setAudioFile(file)
                        handleAudioUpload(file)
                      }
                    }}
                    className="hidden"
                  />
                </label>
              )}
            </div>
            {uploading && (
              <p className="text-sm text-purple-600 mt-2">Carregando áudio...</p>
            )}
          </div>
        )}

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting || uploading}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting || uploading ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              <span>Salvando...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Salvar Card</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  )
}
