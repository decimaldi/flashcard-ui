import React from 'react'
import { motion } from 'framer-motion'
import { motion as motionHtml } from 'framer-motion'
import { FileText, MoreHorizontal, Star } from 'lucide-react'
import type { Deck } from '../../types'

interface DeckCardProps {
  deck: Deck
  onClick: () => void
  onMoreClick: (e: React.MouseEvent) => void
}

export default function DeckCard({ deck, onClick, onMoreClick }: DeckCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
      onClick={onClick}
    >
      <div className="h-2" style={{ background: deck.color || 'linear-gradient(to right, #667eea, #764ba2)' }} />

      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-4">
            <div
              className="w-12 h-12 rounded-lg flex items-center justify-center"
              style={{ background: deck.color || 'linear-gradient(135deg, #667eea, #764ba2)' }}
            >
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800">{deck.name}</h3>
              <p className="text-sm text-gray-500">{deck.description || 'Sem descrição'}</p>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={onMoreClick}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <MoreHorizontal className="w-5 h-5 text-gray-500" />
          </motion.button>
        </div>

        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <FileText className="w-4 h-4" />
            <span>{deck.cardCount} cards</span>
          </div>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm text-gray-600">
              {deck.cardCount > 0 ? Math.round(Math.random() * 20 + 80) : 0}%
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
