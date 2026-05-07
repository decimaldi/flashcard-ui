import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Trash2, Edit2, CheckCircle, XCircle } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import CardAnimation from '../components/cards/CardAnimation'
import CardStats from '../components/cards/CardStats'
import { useCards } from '../hooks/useCards'
import type { Card } from '../types'

export default function CardDetail() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const { cardId } = useParams<{ cardId: string }>()
  const { cards, loading, updateCardStats, fetchCards } = useCards(cardId || '')
  const [currentCard, setCurrentCard] = useState<Card | null>(null)
  const [currentCardIndex, setCurrentCardIndex] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [hasAnswered, setHasAnswered] = useState(false)

  React.useEffect(() => {
    if (cards.length > 0) {
      setCurrentCard(cards[0])
    }
  }, [cards])

  const handleNext = () => {
    if (currentCardIndex < cards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1)
      setCurrentCard(cards[currentCardIndex + 1])
      setIsFlipped(false)
      setHasAnswered(false)
    } else {
      navigate(`/decks/${currentCard?.deckId}`)
    }
  }

  const handlePrevious = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1)
      setCurrentCard(cards[currentCardIndex - 1])
      setIsFlipped(false)
      setHasAnswered(false)
    }
  }

  const handleAnswer = (correct: boolean) => {
    if (!currentCard) return

    // Update card stats
    updateCardStats(currentCard.id, { correct })
      .then(() => {
        fetchCards()
      })
      .catch((error) => {
        console.error('Error updating stats:', error)
      })

    setHasAnswered(true)
  }

  const handleDeleteCard = async () => {
    if (window.confirm('Tem certeza que deseja excluir este card?')) {
      try {
        await cardApi.deleteCard(cardId || '')
        navigate(`/decks/${currentCard?.deckId}`)
      } catch (error) {
        console.error('Error deleting card:', error)
      }
    }
  }

  if (loading || !currentCard) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Carregando card...</p>
      </div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(`/decks/${currentCard.deckId}`)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleDeleteCard}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
            title="Excluir card"
          >
            <Trash2 className="w-5 h-5 text-red-600" />
          </button>
        </div>
      </div>

      {/* Card Animation */}
      <div className="bg-white rounded-2xl shadow-xl p-8">
        <CardAnimation
          card={currentCard}
          onNext={handleNext}
          onPrev={handlePrevious}
        />
      </div>

      {/* Answer Options */}
      {isFlipped && !hasAnswered && currentCard && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          <button
            onClick={() => handleAnswer(true)}
            className="p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-colors border-2 border-transparent hover:border-green-300"
          >
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <p className="font-semibold text-green-700">Correto</p>
          </button>

          <button
            onClick={() => handleAnswer(false)}
            className="p-6 bg-red-50 rounded-xl hover:bg-red-100 transition-colors border-2 border-transparent hover:border-red-300"
          >
            <XCircle className="w-8 h-8 text-red-600 mb-2" />
            <p className="font-semibold text-red-700">Incorreto</p>
          </button>
        </motion.div>
      )}

      {/* Stats */}
      {hasAnswered && currentCard && (
        <CardStats
          correct={currentCard.stats?.correct || 0}
          incorrect={currentCard.stats?.incorrect || 0}
          due={currentCard.stats?.due || 0}
          total={1}
        />
      )}

      {/* Progress */}
      <div className="bg-white rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm text-gray-600">Progresso</p>
          <p className="text-sm font-medium text-gray-800">
            {currentCardIndex + 1} / {cards.length}
          </p>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${((currentCardIndex + 1) / cards.length) * 100}%` }}
            className="h-full bg-gradient-to-r from-purple-500 to-indigo-600"
          />
        </div>
      </div>
    </motion.div>
  )
}
