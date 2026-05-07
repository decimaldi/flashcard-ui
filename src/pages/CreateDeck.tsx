import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Save, Palette, Upload, Type } from 'lucide-react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const deckSchema = z.object({
  name: z.string().min(1, 'Nome obrigatório'),
  description: z.string().optional(),
  icon: z.string().optional(),
  color: z.string().optional(),
})

type DeckFormData = z.infer<typeof deckSchema>

export default function CreateDeck() {
  const navigate = useNavigate()
  const { deckId } = useParams<{ deckId: string }>()

  const [selectedColor, setSelectedColor] = useState('#667eea')
  const [selectedIcon, setSelectedIcon] = useState('FileText')

  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<DeckFormData>({
    resolver: zodResolver(deckSchema),
    defaultValues: {
      name: '',
      description: '',
    },
  })

  const onSubmit = async (data: DeckFormData) => {
    try {
      const response = await deckApi.createDeck(data)
      navigate(`/decks/${response.data.id}`)
    } catch (error) {
      console.error('Error creating deck:', error)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto space-y-6"
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate(deckId ? `/decks/${deckId}` : '/decks')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            {deckId ? 'Editar Deck' : 'Criar Novo Deck'}
          </h1>
          <p className="text-gray-600">
            {deckId ? 'Atualize as informações do deck' : 'Crie um novo deck de flashcards'}
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nome do Deck
          </label>
          <input
            {...register('name')}
            type="text"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="Ex: Inglês Básico, História do Brasil..."
          />
          {errors.name && (
            <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Descrição (Opcional)
          </label>
          <textarea
            {...register('description')}
            rows={4}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            placeholder="Ex: Decks para estudo de inglês, incluindo vocabulário, verbos, etc."
          />
        </div>

        {/* Customization */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Icon Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ícone
            </label>
            <div className="grid grid-cols-4 gap-2">
              {['FileText', 'Book', 'GraduationCap', 'Star', 'Lightbulb', 'Target', 'Zap', 'Heart'].map((icon) => (
                <button
                  key={icon}
                  type="button"
                  onClick={() => setSelectedIcon(icon)}
                  className={`p-3 rounded-lg transition-all ${
                    selectedIcon === icon
                      ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                  title={icon}
                >
                  <Type className="w-5 h-5" />
                </button>
              ))}
            </div>
          </div>

          {/* Color Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cor
            </label>
            <div className="flex gap-2 flex-wrap">
              {['#667eea', '#764ba2', '#f59e0b', '#10b981', '#ef4444', '#3b82f6'].map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => setSelectedColor(color)}
                  className={`w-10 h-10 rounded-lg transition-all hover:scale-110 ${
                    selectedColor === color
                      ? 'ring-4 ring-offset-2 ring-purple-500'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-600 hover:to-indigo-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
              />
              <span>Salvando...</span>
            </>
          ) : (
            <>
              <Save className="w-5 h-5" />
              <span>Salvar Deck</span>
            </>
          )}
        </button>
      </form>
    </motion.div>
  )
}
