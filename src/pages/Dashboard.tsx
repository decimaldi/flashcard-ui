import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Plus, TrendingUp } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { useDecks } from '../hooks/useDecks'
import DeckList from '../components/decks/DeckList'

export default function Dashboard() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { decks, loading, error } = useDecks()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Olá, {user?.name}! 👋</h1>
        <p className="text-gray-600 mt-2">Bem-vindo ao seu painel de flashcards</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl p-6 text-white">
          <FileText className="w-8 h-8 mb-4" />
          <p className="text-3xl font-bold">{decks.length}</p>
          <p className="text-purple-100">Decks criados</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl p-6 text-white">
          <TrendingUp className="w-8 h-8 mb-4" />
          <p className="text-3xl font-bold">{decks.reduce((acc, deck) => acc + deck.cardCount, 0)}</p>
          <p className="text-green-100">Cards no total</p>
        </div>

        <button
          onClick={() => navigate('/decks/new')}
          className="bg-white border-2 border-dashed border-gray-300 rounded-2xl p-6 hover:border-purple-500 hover:bg-purple-50 transition-all flex flex-col items-center justify-center"
        >
          <Plus className="w-8 h-8 text-gray-400 hover:text-purple-500 mb-2" />
          <p className="text-gray-600 hover:text-purple-600 font-medium">Criar novo deck</p>
        </button>
      </motion.div>

      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Seus Decks</h2>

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
            <p className="text-gray-500 text-lg">Nenhum deck criado ainda</p>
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
              // Implementar menu de opções do deck
              console.log('Deck options:', deckId)
            }}
          />
        )}
      </div>
    </motion.div>
  )
}
