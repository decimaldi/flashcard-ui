import { useState, useEffect } from 'react'
import { cardApi } from '../utils/api'
import type { Card } from '../types'

export function useCards(deckId: string) {
  const [cards, setCards] = useState<Card[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchCards = async () => {
    setLoading(true)
    setError(null)
    try {
      const response = await cardApi.getCards(deckId)
      setCards(response.data)
    } catch (err: any) {
      setError(err.response?.data?.error || 'Erro ao carregar cards')
    } finally {
      setLoading(false)
    }
  }

  const createCard = async (data: any) => {
    try {
      const response = await cardApi.createCard(deckId, data)
      setCards((prev) => [...prev, response.data])
      return response.data
    } catch (err: any) {
      throw err
    }
  }

  const updateCard = async (cardId: string, data: any) => {
    try {
      const response = await cardApi.updateCard(cardId, data)
      setCards((prev) =>
        prev.map((card) => (card.id === cardId ? response.data : card))
      )
      return response.data
    } catch (err: any) {
      throw err
    }
  }

  const deleteCard = async (cardId: string) => {
    try {
      await cardApi.deleteCard(cardId)
      setCards((prev) => prev.filter((card) => card.id !== cardId))
    } catch (err: any) {
      throw err
    }
  }

  useEffect(() => {
    if (deckId) {
      fetchCards()
    }
  }, [deckId])

  return { cards, loading, error, fetchCards, createCard, updateCard, deleteCard }
}
