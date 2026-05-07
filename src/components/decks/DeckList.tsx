import React from 'react'
import { motion } from 'framer-motion'
import DeckCard from './DeckCard'
import type { Deck } from '../../types'

interface DeckListProps {
  decks: Deck[]
  onDeckClick: (deckId: string) => void
  onDeckMoreClick: (deckId: string, e: React.MouseEvent) => void
}

export default function DeckList({ decks, onDeckClick, onDeckMoreClick }: DeckListProps) {
  return (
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
            onClick={() => onDeckClick(deck.id)}
            onMoreClick={(e) => onDeckMoreClick(deck.id, e)}
          />
        </motion.div>
      ))}
    </div>
  )
}
