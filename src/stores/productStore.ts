import { defineStore } from 'pinia'
import { ref } from 'vue'
import productService from '@/services/productService'
import type { Product, ProductPayload } from '@/services/productService'

export const useProductStore = defineStore('product', () => {
  const products = ref<Product[]>([])
  const currentProduct = ref<Product | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const successMessage = ref<string | null>(null)
  const validationErrors = ref<Record<string, string[]>>({})

  function clearMessages() {
    error.value = null
    successMessage.value = null
    validationErrors.value = {}
  }

  async function fetchProducts() {
    loading.value = true
    clearMessages()
    try {
      const response = await productService.getAll()
      products.value = response.data
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al cargar los productos'
    } finally {
      loading.value = false
    }
  }

  async function fetchProduct(id: number) {
    loading.value = true
    clearMessages()
    try {
      const response = await productService.getById(id)
      currentProduct.value = response.data
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al cargar el producto'
    } finally {
      loading.value = false
    }
  }

  async function createProduct(payload: ProductPayload) {
    loading.value = true
    clearMessages()
    try {
      const response = await productService.create(payload)
      successMessage.value = response.message
      await fetchProducts()
      return true
    } catch (err: any) {
      if (err.response?.status === 422) {
        validationErrors.value = err.response.data.errors || {}
        error.value = err.response.data.message || 'Error de validación'
      } else {
        error.value = err.response?.data?.message || 'Error al crear el producto'
      }
      return false
    } finally {
      loading.value = false
    }
  }

  async function updateProduct(id: number, payload: ProductPayload) {
    loading.value = true
    clearMessages()
    try {
      const response = await productService.update(id, payload)
      successMessage.value = response.message
      await fetchProducts()
      return true
    } catch (err: any) {
      if (err.response?.status === 422) {
        validationErrors.value = err.response.data.errors || {}
        error.value = err.response.data.message || 'Error de validación'
      } else {
        error.value = err.response?.data?.message || 'Error al actualizar el producto'
      }
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteProduct(id: number) {
    loading.value = true
    clearMessages()
    try {
      const response = await productService.delete(id)
      successMessage.value = response.message
      await fetchProducts()
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al eliminar el producto'
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    products,
    currentProduct,
    loading,
    error,
    successMessage,
    validationErrors,
    clearMessages,
    fetchProducts,
    fetchProduct,
    createProduct,
    updateProduct,
    deleteProduct,
  }
})
