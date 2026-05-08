import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Decks from './pages/Decks'
import DeckDetail from './pages/DeckDetail'
import CreateDeck from './pages/CreateDeck'
import Cards from './pages/Cards'
import CreateCard from './pages/CreateCard'
import CardDetail from './pages/CardDetail'
import NotFound from './pages/NotFound'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = localStorage.getItem('token')
  if (!token) return <Navigate to="/login" replace />
  return <>{children}</>
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route 
            path="/decks" 
            element={
              <ProtectedRoute>
                <Decks />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decks/new" 
            element={
              <ProtectedRoute>
                <CreateDeck />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decks/:deckId" 
            element={
              <ProtectedRoute>
                <DeckDetail />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decks/:deckId/cards" 
            element={
              <ProtectedRoute>
                <Cards />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decks/:deckId/cards/new" 
            element={
              <ProtectedRoute>
                <CreateCard />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/decks/:deckId/cards/:cardId" 
            element={
              <ProtectedRoute>
                <CardDetail />
              </ProtectedRoute>
            } 
          />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}