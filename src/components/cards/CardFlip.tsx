import React from 'react'
import { motion } from 'framer-motion'

interface CardFlipProps {
  front: React.ReactNode
  back: React.ReactNode
  isFlipped: boolean
  onFlip: () => void
  duration?: number
}

export default function CardFlip({
  front,
  back,
  isFlipped,
  onFlip,
  duration = 0.6,
}: CardFlipProps) {
  return (
    <div className="relative w-full h-full cursor-pointer" onClick={onFlip}>
      <motion.div
        className="absolute inset-0"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration, type: 'spring', damping: 15 }}
        style={{
          transformStyle: 'preserve-3d',
        }}
      >
        <div className="relative w-full h-full" style={{ backfaceVisibility: 'hidden' }}>
          <div className="w-full h-full bg-white rounded-2xl shadow-xl p-8 flex items-center justify-center text-2xl font-semibold">
            {front}
          </div>
        </div>

        <div className="absolute inset-0" style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden' }}>
          <div className="w-full h-full bg-gradient-to-br from-purple-50 to-indigo-50 rounded-2xl shadow-xl p-8 flex items-center justify-center">
            {back}
          </div>
        </div>
      </motion.div>
    </div>
  )
}
