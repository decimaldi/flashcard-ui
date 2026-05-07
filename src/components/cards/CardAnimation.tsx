import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import CardFlip from './CardFlip'
import type { Card } from '../../types'

interface CardAnimationProps {
  card: Card
  onNext: () => void
  onPrev: () => void
}

export default function CardAnimation({ card, onNext, onPrev }: CardAnimationProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [hasAnswered, setHasAnswered] = useState(false)

  const handleCardClick = () => {
    if (!hasAnswered) {
      setIsFlipped(!isFlipped)
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-[400px]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <CardFlip
          front={card.front}
          back={card.back}
          isFlipped={isFlipped}
          onFlip={handleCardClick}
        />
      </motion.div>

      <div className="flex items-center gap-4 mt-8">
        <button
          onClick={onPrev}
          disabled={hasAnswered}
          className="px-6 py-3 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Anterior
        </button>

        {hasAnswered && (
          <button
            onClick={() => {
              setIsFlipped(false)
              setHasAnswered(false)
              onNext()
            }}
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-medium hover:from-purple-600 hover:to-indigo-700 transition-colors"
          >
            Próximo
          </button>
        )}
      </div>

      <p className="text-gray-500 mt-4 text-sm">
        {isFlipped ? 'Clique para voltar' : 'Clique para revelar a resposta'}
      </p>
    </div>
  )
}
