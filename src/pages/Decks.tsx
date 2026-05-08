import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Filter, FileText } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDecks } from '../hooks/useDecks'
import DeckCard from '../components/decks/DeckCard'

export default function Decks() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { decks, loading, error, fetchDecks } = useDecks()

  const handleDeckClick = (deckId: string) => {
    navigate(`/decks/${deckId}`)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Meus Decks</h1>
          <p className="text-gray-500 mt-1">Gerencie seus flashcards</p>
        </div>
        <button
          onClick={() => navigate('/decks/new')}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Novo Deck</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar decks..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            <span>Filtrar</span>
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-purple-500"></div>
        </div>
      ) : error ? (
        <div className="bg-red-50 text-red-600 p-4 rounded-lg">{error}</div>
      ) : decks.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <FileText className="w-12 h-12 text-purple-500" />
          </div>
          <h3 className="text-xl font-semibold text-gray-800 mb-2">Nenhum deck ainda</h3>
          <p className="text-gray-500 mb-6">Crie seu primeiro deck para começar a estudar!</p>
          <button
            onClick={() => navigate('/decks/new')}
            className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all"
          >
            Criar Deck
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((deck, index) => (
            <motion.div
              key={deck.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <DeckCard
                deck={deck}
                onClick={() => handleDeckClick(deck.id)}
              />
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  )
}