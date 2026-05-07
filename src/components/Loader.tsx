import React from 'react'

interface LoaderProps {
  size?: 'small' | 'medium' | 'large'
}

export default function Loader({ size = 'medium' }: LoaderProps) {
  const sizes = {
    small: 'w-4 h-4 border-2',
    medium: 'w-6 h-6 border-2',
    large: 'w-10 h-10 border-3'
  }

  return (
    <div className="loading-spinner" style={sizes[size]}>
      <div className="animate-spin rounded-full h-full w-full border-t-2 border-purple-500" />
    </div>
  )
}
