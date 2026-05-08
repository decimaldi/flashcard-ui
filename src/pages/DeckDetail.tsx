import React from 'react'
import { motion } from 'framer-motion'
import { Plus, ArrowLeft, Trash2, Edit2, FileText } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDecks } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import DeckList from '../components/decks/DeckList'
import type { Deck } from '../types'

export default function DeckDetail() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { deckId } = useParams<{ deckId: string }>()
  const { decks, loading: decksLoading } = useDecks()
  const { cards, loading: cardsLoading } = useCards(deckId || '')

  const deck = decks.find((d: Deck) => String(d.id) === deckId)

  React.useEffect(() => {
    if (!deckId) return
  }, [deckId])

  if (decksLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
      </div>
    )
  }

  if (!deck) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Deck não encontrado</p>
        <button
          onClick={() => navigate('/decks')}
          className="mt-4 text-purple-600 hover:text-purple-700"
        >
          Voltar para decks
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto"
    >
      <div className="mb-8">
        <button
          onClick={() => navigate('/decks')}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-4"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Voltar para decks</span>
        </button>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div
              className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl"
              style={{ background: deck.color || '#667eea' }}
            >
              {deck.icon || '📚'}
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">{deck.name}</h1>
              <p className="text-gray-500">{deck.description || 'Sem descrição'}</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate(`/decks/${deckId}/cards`)}
              className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg hover:bg-purple-200 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              <span>Adicionar Card</span>
            </button>
            <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg">
              <Edit2 className="w-5 h-5" />
            </button>
            <button className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 rounded-lg">
              <Trash2 className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">Cards do Deck ({cards.length})</h2>
        </div>

        {cardsLoading ? (
          <div className="flex justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-purple-500"></div>
          </div>
        ) : cards.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
            <p>Nenhum card ainda</p>
            <button
              onClick={() => navigate(`/decks/${deckId}/cards/new`)}
              className="mt-4 text-purple-600 hover:text-purple-700 font-medium"
            >
              Criar primeiro card
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card: any) => (
              <div
                key={card.id}
                onClick={() => navigate(`/decks/${deckId}/cards/${card.id}`)}
                className="bg-gray-50 rounded-lg p-4 hover:bg-purple-50 cursor-pointer transition-colors"
              >
                <div className="font-medium text-gray-800 truncate">{card.front}</div>
                <div className="text-gray-500 text-sm truncate mt-1">{card.back}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}