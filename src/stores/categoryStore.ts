import { defineStore } from 'pinia'
import { ref } from 'vue'
import categoryService from '@/services/categoryService'
import type { Category, CategoryPayload } from '@/services/categoryService'

export const useCategoryStore = defineStore('category', () => {
  const categories = ref<Category[]>([])
  const currentCategory = ref<Category | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)
  const successMessage = ref<string | null>(null)
  const validationErrors = ref<Record<string, string[]>>({})

  function clearMessages() {
    error.value = null
    successMessage.value = null
    validationErrors.value = {}
  }

  async function fetchCategories() {
    loading.value = true
    clearMessages()
    try {
      const response = await categoryService.getAll()
      categories.value = response.data
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al cargar las categorías'
    } finally {
      loading.value = false
    }
  }

  async function fetchCategory(id: number) {
    loading.value = true
    clearMessages()
    try {
      const response = await categoryService.getById(id)
      currentCategory.value = response.data
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al cargar la categoría'
    } finally {
      loading.value = false
    }
  }

  async function createCategory(payload: CategoryPayload) {
    loading.value = true
    clearMessages()
    try {
      const response = await categoryService.create(payload)
      successMessage.value = response.message
      await fetchCategories()
      return true
    } catch (err: any) {
      if (err.response?.status === 422) {
        validationErrors.value = err.response.data.errors || {}
        error.value = err.response.data.message || 'Error de validación'
      } else {
        error.value = err.response?.data?.message || 'Error al crear la categoría'
      }
      return false
    } finally {
      loading.value = false
    }
  }

  async function updateCategory(id: number, payload: CategoryPayload) {
    loading.value = true
    clearMessages()
    try {
      const response = await categoryService.update(id, payload)
      successMessage.value = response.message
      await fetchCategories()
      return true
    } catch (err: any) {
      if (err.response?.status === 422) {
        validationErrors.value = err.response.data.errors || {}
        error.value = err.response.data.message || 'Error de validación'
      } else {
        error.value = err.response?.data?.message || 'Error al actualizar la categoría'
      }
      return false
    } finally {
      loading.value = false
    }
  }

  async function deleteCategory(id: number) {
    loading.value = true
    clearMessages()
    try {
      const response = await categoryService.delete(id)
      successMessage.value = response.message
      await fetchCategories()
      return true
    } catch (err: any) {
      error.value = err.response?.data?.message || 'Error al eliminar la categoría'
      return false
    } finally {
      loading.value = false
    }
  }

  return {
    categories,
    currentCategory,
    loading,
    error,
    successMessage,
    validationErrors,
    clearMessages,
    fetchCategories,
    fetchCategory,
    createCategory,
    updateCategory,
    deleteCategory,
  }
})
