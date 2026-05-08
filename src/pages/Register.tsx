import React from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import RegisterForm from '../components/auth/RegisterForm'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { isAuthenticated, user } = useAuth()
  const navigate = useNavigate()

  React.useEffect(() => {
    if (isAuthenticated && user) {
      navigate('/decks')
    }
  }, [isAuthenticated, user, navigate])

  if (isAuthenticated && user) {
    return null
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex items-center justify-center p-4"
    >
      <RegisterForm />
    </motion.div>
  )
}