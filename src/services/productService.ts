import apiClient from './axios'
import type { AxiosResponse } from 'axios'

export interface Product {
  id: number
  name: string
  description: string | null
  price: number
  stock: number
  category_id: number
  category?: {
    id: number
    name: string
    description: string | null
  }
  created_at?: string
  updated_at?: string
}

export interface ProductPayload {
  name: string
  description?: string
  price: number
  stock: number
  category_id: number
}

export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

const productService = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    const response: AxiosResponse<ApiResponse<Product[]>> = await apiClient.get('/products')
    return response.data
  },

  async getById(id: number): Promise<ApiResponse<Product>> {
    const response: AxiosResponse<ApiResponse<Product>> = await apiClient.get(`/products/${id}`)
    return response.data
  },

  async create(payload: ProductPayload): Promise<ApiResponse<Product>> {
    const response: AxiosResponse<ApiResponse<Product>> = await apiClient.post('/products', payload)
    return response.data
  },

  async update(id: number, payload: ProductPayload): Promise<ApiResponse<Product>> {
    const response: AxiosResponse<ApiResponse<Product>> = await apiClient.put(`/products/${id}`, payload)
    return response.data
  },

  async delete(id: number): Promise<ApiResponse<null>> {
    const response: AxiosResponse<ApiResponse<null>> = await apiClient.delete(`/products/${id}`)
    return response.data
  },
}

export default productService
