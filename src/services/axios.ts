import axios from 'axios'
import type { AxiosInstance, AxiosError } from 'axios'
import { createDemoAdapter } from './demoAdapter'

const apiClient: AxiosInstance = axios.create({
  baseURL: 'http://localhost:8000/api',
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000,
})

if (import.meta.env.MODE === 'demo') {
  apiClient.defaults.adapter = createDemoAdapter()
}

// Interceptor de respuesta — manejo global de errores
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ success: boolean; message: string; errors?: Record<string, string[]> }>) => {
    if (error.response) {
      const status = error.response.status
      const data = error.response.data

      if (status === 422 && data?.errors) {
        // Errores de validación — se propagan al componente
        return Promise.reject(error)
      }

      if (status === 404) {
        console.error('[API 404]', data?.message || 'Recurso no encontrado')
      } else if (status >= 500) {
        console.error('[API 500+]', data?.message || 'Error interno del servidor')
      }
    } else if (error.request) {
      console.error('[API] No se pudo conectar al servidor. Verifica que el backend esté corriendo.')
    } else {
      console.error('[API]', error.message)
    }

    return Promise.reject(error)
  }
)

export default apiClient
