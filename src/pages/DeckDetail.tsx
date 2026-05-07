import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, ArrowLeft, Trash2, Edit2 } from 'lucide-react'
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
  const { decks, loading: decksLoading, fetchDecks } = useDecks()
  const { cards, loading: cardsLoading, fetchCards } = useCards(deckId || '')

  const deck = decks.find((d) => d.id === deckId)

  React.useEffect(() => {
    if (deckId) {
      fetchCards()
    }
  }, [deckId, fetchCards])

  if (!deck && !decksLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Deck não encontrado</p>
        <button
          onClick={() => navigate('/decks')}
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
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate('/decks')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">{deck?.name}</h1>
          <p className="text-gray-600">{deck?.description || 'Sem descrição'}</p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar cards..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(`/decks/${deckId}/cards/new`)}
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            <span>Novo Card</span>
          </button>
          <button
            onClick={() => {
              // Implementar edição do deck
              console.log('Edit deck:', deckId)
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Editar deck"
          >
            <Edit2 className="w-5 h-5 text-gray-600" />
          </button>
          <button
            onClick={() => {
              // Implementar exclusão do deck
              console.log('Delete deck:', deckId)
            }}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
            title="Excluir deck"
          >
            <Trash2 className="w-5 h-5 text-red-600" />
          </button>
        </div>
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
          <p className="text-gray-500 text-lg">Nenhum card neste deck</p>
          <p className="text-gray-400 mt-2">Crie o primeiro card para começar a treinar</p>
          <button
            onClick={() => navigate(`/decks/${deckId}/cards/new`)}
            className="mt-6 px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700"
          >
            Criar Card
          </button>
        </motion.div>
      ) : (
        <DeckList
          decks={cards.map((card) => ({
            id: card.id,
            name: card.front,
            description: card.back,
            cardCount: 1,
            createdAt: card.createdAt,
            updatedAt: card.updatedAt,
          }))}
          onDeckClick={() => {
            // Card click - abrir detalhes do card
            console.log('Card clicked:', cards[0].id)
          }}
          onDeckMoreClick={() => {
            console.log('Card options:', cards[0].id)
          }}
        />
      )}
    </motion.div>
  )
}
