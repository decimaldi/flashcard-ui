import React from 'react'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  disabled?: boolean
  className?: string
  variant?: 'primary' | 'secondary'
  icon?: React.ReactNode
}

export default function Button({
  children,
  onClick,
  disabled = false,
  className = '',
  variant = 'primary',
  icon,
}: ButtonProps) {
  const baseStyle = 'px-6 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white hover:from-purple-600 hover:to-indigo-700',
    secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300'
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {icon && <span className="inline-block mr-2">{icon}</span>}
      {children}
    </button>
  )
}
