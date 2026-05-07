import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            © 2026 Flashcard. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500">
            Treine sua escuta e fala com flashcards interativos
          </p>
        </div>
      </div>
    </footer>
  )
}
