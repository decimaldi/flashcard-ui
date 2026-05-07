import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Edit2, Trash2, Play } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDecks } from '../hooks/useDecks'
import { useCards } from '../hooks/useCards'
import type { Card } from '../types'

export default function Cards() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { deckId } = useParams<{ deckId: string }>()
  const { decks, loading: decksLoading } = useDecks()
  const { cards, loading: cardsLoading, deleteCard, fetchCards } = useCards(deckId || '')

  const deck = decks.find((d) => d.id === deckId)

  React.useEffect(() => {
    if (deckId) {
      fetchCards()
    }
  }, [deckId, fetchCards])

  const handleDeleteCard = async (cardId: string) => {
    if (window.confirm('Tem certeza que deseja excluir este card?')) {
      try {
        await deleteCard(cardId)
      } catch (error) {
        console.error('Error deleting card:', error)
      }
    }
  }

  if (!deck && !decksLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Deck não encontrado</p>
        <button
          onClick={() => navigate(`/decks/${deckId}`)}
          className="mt-4 px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700"
        >
          Voltar
        </button>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{deck?.name}</h1>
          <p className="text-gray-600">{cards.length} cards neste deck</p>
        </div>

        <button
          onClick={() => navigate(`/decks/${deckId}/cards/new`)}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Card</span>
        </button>
      </div>

      {/* Search */}
      <div className="flex-1 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar cards..."
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
      </div>

      {cardsLoading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Carregando cards...</p>
        </div>
      ) : cards.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-2xl border border-gray-200"
        >
          <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">Nenhum card encontrado</p>
          <p className="text-gray-400 mt-2">Crie o primeiro card para começar a treinar</p>
          <button
            onClick={() => navigate(`/decks/${deckId}/cards/new`)}
            className="mt-6 px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700"
          >
            Criar Card
          </button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {cards.map((card) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow cursor-pointer"
              onClick={() => navigate(`/cards/${card.id}`)}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="font-semibold text-gray-800 line-clamp-2">{card.front}</h3>
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    handleDeleteCard(card.id)
                  }}
                  className="p-1 hover:bg-red-50 rounded transition-colors"
                  title="Excluir card"
                >
                  <Trash2 className="w-4 h-4 text-red-600" />
                </button>
              </div>
              <p className="text-gray-600 text-sm line-clamp-3 mb-4">{card.back}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-gray-400">
                  {new Date(card.createdAt).toLocaleDateString('pt-BR')}
                </span>
                <button className="flex items-center gap-1 text-purple-600 hover:text-purple-700 text-sm font-medium">
                  <Play className="w-4 h-4" />
                  <span>Treinar</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}
