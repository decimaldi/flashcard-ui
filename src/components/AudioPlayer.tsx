import React, { useRef, useEffect, useState } from 'react'

interface AudioFile {
  id: string
  name: string
  url: string
  duration?: number
  uploadedAt: string
}

interface AudioPlayerProps {
  audioFile: AudioFile | null
  onUpload: () => void
  onPlayPause: () => void
  isPlaying: boolean
  currentTime: number
  duration: number
  progressPercent: number
  isUploading: boolean
  uploadStatus: 'idle' | 'loading' | 'success' | 'error'
  errorMessage: string
  onReset?: () => void
}

export default function AudioPlayer({
  audioFile,
  onUpload,
  onPlayPause,
  isPlaying,
  currentTime,
  duration,
  progressPercent,
  isUploading,
  uploadStatus,
  errorMessage,
  onReset,
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [volume, setVolume] = useState(1)

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  return (
    <div className="player-container">
      {/* Player Header */}
      <div className="player-header">
        <div className="player-icon">
          <svg viewBox="0 0 24 24">
            <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
          </svg>
        </div>
        <div>
          <h2 style={{ fontSize: '24px', fontWeight: '600', margin: 0 }}>
            {audioFile?.name || 'Nenhum áudio carregado'}
          </h2>
          <p style={{ fontSize: '14px', color: '#6b7280', margin: '4px 0 0 0' }}>
            {audioFile ? `Áudio carregado • ${formatTime(duration)}` : 'Faça upload para começar'}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      {audioFile && (
        <div className="progress-container">
          <div
            className="progress-bar"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      )}

      {/* Time Display */}
      {audioFile && (
        <div className="time-display">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      )}

      {/* Controls */}
      {audioFile && (
        <div className="controls">
          {onReset && (
            <button
              className="control-btn"
              onClick={onReset}
              aria-label="Tocar anterior"
            >
              <svg viewBox="0 0 24 24">
                <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
              </svg>
            </button>
          )}

          <button
            className={`control-btn play-btn ${isPlaying ? 'playing' : ''}`}
            onClick={onPlayPause}
            aria-label={isPlaying ? 'Pausar' : 'Tocar'}
          >
            {isPlaying ? (
              <svg viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>
              </svg>
            ) : (
              <svg viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            )}
          </button>

          {onReset && (
            <button
              className="control-btn"
              onClick={onReset}
              aria-label="Tocar novamente"
            >
              <svg viewBox="0 0 24 24">
                <path d="M12 5V1L7 6l5 5V7c3.31 0 6 2.69 6 6s-2.69 6-6 6-6-2.69-6-6H4c0 4.42 3.58 8 8 8s8-3.58 8-8-3.58-8-8-8z"/>
              </svg>
            </button>
          )}
        </div>
      )}

      {/* Volume Control */}
      {audioFile && (
        <div className="volume-container">
          <svg className="volume-icon" viewBox="0 0 24 24">
            <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
          </svg>
          <input
            type="range"
            className="volume-slider"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>
      )}

      {/* Upload Button */}
      <div className="upload-container">
        <input
          type="file"
          accept="audio/mpeg,audio/mp3,audio/wav,audio/ogg,audio/m4a"
          onChange={(e) => {
            const file = e.target.files?.[0]
            if (file) {
              onUpload()
            }
          }}
        />
        <button
          className="upload-btn"
          onClick={onUpload}
          disabled={isUploading}
        >
          {isUploading ? (
            <>
              <div className="loading-spinner" />
              <span>Carregando...</span>
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24">
                <path d="M9 16h6v-6h4l-7-7-7 7h4zm-4 2h14v2H5z"/>
              </svg>
              <span>{audioFile ? 'Carregar novo áudio' : 'Carregar áudio'}</span>
            </>
          )}
        </button>
      </div>

      {/* Status Messages */}
      {uploadStatus === 'success' && (
        <div className="success-message">
          ✓ Áudio carregado com sucesso!
        </div>
      )}

      {uploadStatus === 'error' && (
        <div className="error-message">
          ✗ {errorMessage || 'Erro ao carregar áudio'}
        </div>
      )}
    </div>
  )
}

function formatTime(time: number): string {
  if (isNaN(time)) return '0:00'
  const minutes = Math.floor(time / 60)
  const seconds = Math.floor(time % 60)
  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}
