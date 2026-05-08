import { useState, useEffect } from 'react'
import { deckApi } from '../utils/api'
import type { Deck } from '../types'

export function useDecks() {
  const [decks, setDecks] = useState<Deck[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchDecks = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await deckApi.getDecks()
      setDecks(response.decks || response.data || response || [])
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar decks')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDecks()
  }, [])

  return { decks, loading, error, fetchDecks }
}
