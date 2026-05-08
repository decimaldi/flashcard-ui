import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Trash2, Edit2, RotateCw, CheckCircle, XCircle } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { cardApi } from '../utils/api'
import type { Card } from '../types'

export default function CardDetail() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { deckId, cardId } = useParams<{ deckId: string; cardId: string }>()
  const [card, setCard] = useState<Card | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [isFlipped, setIsFlipped] = useState(false)

  useEffect(() => {
    if (!cardId) return
    setLoading(true)
    cardApi.getCard(cardId)
      .then(setCard)
      .catch((err: any) => {
        setError(err.response?.data?.error || 'Erro ao carregar card')
      })
      .finally(() => setLoading(false))
  }, [cardId])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  if (error || !card) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">{error || 'Card não encontrado'}</p>
        <button
          onClick={() => navigate(`/decks/${deckId}/cards`)}
          className="mt-4 px-6 py-2 bg-purple-500 text-white rounded-lg"
        >
          Voltar
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-2xl mx-auto p-6"
    >
      <button
        onClick={() => navigate(`/decks/${deckId}/cards`)}
        className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        Voltar para Cards
      </button>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 p-4 flex justify-between items-center">
          <h2 className="text-white font-semibold">Card #{card.id}</h2>
          <div className="flex gap-2">
            <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 text-white">
              <Edit2 className="w-5 h-5" />
            </button>
            <button className="p-2 bg-white/20 rounded-lg hover:bg-white/30 text-white">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-8">
          <div
            className="min-h-[200px] flex items-center justify-center text-2xl font-medium cursor-pointer"
            onClick={() => setIsFlipped(!isFlipped)}
          >
            {isFlipped ? card.back : card.front}
          </div>

          <div className="flex justify-center mt-6">
            <button
              onClick={() => setIsFlipped(!isFlipped)}
              className="flex items-center gap-2 px-6 py-3 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200"
            >
              <RotateCw className="w-5 h-5" />
              Virar Card
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}