export interface AudioFile {
  id: string
  name: string
  url: string
  duration?: number
  uploadedAt: string
}

export interface UploadStatus {
  idle: 'idle'
  loading: 'loading'
  success: 'success'
  error: 'error'
}

export type UploadStatusType = 'idle' | 'loading' | 'success' | 'error'
