import axios from 'axios'
import type { ApiResponse } from '../../types'

const API_BASE_URL = '/api'

const fileUploadApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'multipart/form-data',
  },
})

// Upload de audio
export const uploadAudio = async (file: File) => {
  const formData = new FormData()
  formData.append('audio', file)

  const response = await fileUploadApi.post<ApiResponse<{ filename: string; url: string }>>(
    '/upload',
    formData
  )

  return response.data
}

export default fileUploadApi
