import apiClient from './axios'
import type { AxiosResponse } from 'axios'

export interface Category {
  id: number
  name: string
  description: string | null
  products_count?: number
  created_at?: string
  updated_at?: string
}

export interface CategoryPayload {
  name: string
  description?: string
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

const categoryService = {
  async getAll(): Promise<ApiResponse<Category[]>> {
    const response: AxiosResponse<ApiResponse<Category[]>> = await apiClient.get('/categories')
    return response.data
  },

  async getById(id: number): Promise<ApiResponse<Category>> {
    const response: AxiosResponse<ApiResponse<Category>> = await apiClient.get(`/categories/${id}`)
    return response.data
  },

  async create(payload: CategoryPayload): Promise<ApiResponse<Category>> {
    const response: AxiosResponse<ApiResponse<Category>> = await apiClient.post('/categories', payload)
    return response.data
  },

  async update(id: number, payload: CategoryPayload): Promise<ApiResponse<Category>> {
    const response: AxiosResponse<ApiResponse<Category>> = await apiClient.put(`/categories/${id}`, payload)
    return response.data
  },

  async delete(id: number): Promise<ApiResponse<null>> {
    const response: AxiosResponse<ApiResponse<null>> = await apiClient.delete(`/categories/${id}`)
    return response.data
  },
}

export default categoryService
