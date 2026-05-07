import React from 'react'
import { motion } from 'framer-motion'
import { Plus, Search, Filter } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useDecks } from '../hooks/useDecks'
import DeckList from '../components/decks/DeckList'

export default function Decks() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { decks, loading, error, fetchDecks } = useDecks()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Todos os Decks</h1>
          <p className="text-gray-600 mt-2">Gerencie seus decks de flashcards</p>
        </div>

        <button
          onClick={() => navigate('/decks/new')}
          className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span>Criar Deck</span>
        </button>
      </div>

      {/* Search and filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar decks..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
        </div>
        <button className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
          <Filter className="w-5 h-5 text-gray-600" />
          <span>Filtros</span>
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <p className="text-gray-500">Carregando decks...</p>
        </div>
      ) : error ? (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center text-red-600">
          {error}
        </div>
      ) : decks.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-12 bg-white rounded-2xl border border-gray-200"
        >
          <FileText className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-500 text-lg">Nenhum deck encontrado</p>
          <p className="text-gray-400 mt-2">Crie seu primeiro deck para começar a treinar</p>
          <button
            onClick={() => navigate('/decks/new')}
            className="mt-6 px-6 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all"
          >
            Criar Deck
          </button>
        </motion.div>
      ) : (
        <DeckList
          decks={decks}
          onDeckClick={(deckId) => navigate(`/decks/${deckId}`)}
          onDeckMoreClick={(deckId) => {
            console.log('Deck options:', deckId)
          }}
        />
      )}
    </motion.div>
  )
}
