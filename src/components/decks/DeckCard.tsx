import React from 'react'
import { motion } from 'framer-motion'
import { FileText, MoreHorizontal } from 'lucide-react'
import type { Deck } from '../../types'

interface DeckCardProps {
  deck: Deck
  onClick: () => void
}

export default function DeckCard({ deck, onClick }: DeckCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer hover:shadow-xl transition-shadow"
      onClick={onClick}
    >
      <div 
        className="h-2" 
        style={{ background: deck.color || '#667eea' }} 
      />

      <div className="p-6">
        <div className="flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-lg flex items-center justify-center"
            style={{ background: deck.color || '#667eea' }}
          >
            <span className="text-2xl">{deck.icon || '📚'}</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800">{deck.name}</h3>
            <p className="text-sm text-gray-500">{deck.description || 'Sem descrição'}</p>
          </div>
        </div>

        <div className="flex items-center justify-between mt-4 text-sm text-gray-500">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4" />
            <span>{(deck as any).cardCount || 0} cards</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}