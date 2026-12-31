import { AxiosError } from 'axios'
import type { AxiosAdapter, AxiosResponse, InternalAxiosRequestConfig } from 'axios'
import type { Product } from './productService'
import type { Category } from './categoryService'

type DemoData = { products: Product[]; categories: Category[] }
const storageKey = 'overskull-demo-v1'

function seed(): DemoData {
  return {
    categories: [
      { id: 1, name: 'Camisetas', description: 'Camisetas de algodón' },
      { id: 2, name: 'Accesorios', description: 'Accesorios urbanos' },
      { id: 3, name: 'Sudaderas', description: 'Prendas de abrigo' },
    ],
    products: [
      { id: 1, name: 'Camiseta Acid Wash', description: 'Camiseta de algodón lavado', price: 79, stock: 24, category_id: 1 },
      { id: 2, name: 'Gorra Black Label', description: 'Gorra ajustable', price: 49, stock: 6, category_id: 2 },
      { id: 3, name: 'Sudadera Night Shift', description: 'Sudadera de corte amplio', price: 159, stock: 8, category_id: 3 },
      { id: 4, name: 'Camiseta Oversized', description: 'Camiseta de corte amplio', price: 89, stock: 18, category_id: 1 },
      { id: 5, name: 'Bolso Crossbody', description: 'Bolso compacto', price: 99, stock: 12, category_id: 2 },
    ],
  }
}

export function resetDemo() {
  try { localStorage.removeItem(storageKey) } catch { /* Storage can be unavailable. */ }
  window.location.reload()
}

export function createDemoAdapter(): AxiosAdapter {
  let data = seed()
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || 'null') as DemoData | null
    if (saved && Array.isArray(saved.products) && Array.isArray(saved.categories)) data = saved
  } catch { /* Start with seed data if storage is unavailable or invalid. */ }

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(data)) } catch { /* Keep changes in memory. */ }
  }
  function productWithCategory(product: Product): Product {
    return { ...product, category: data.categories.find(category => category.id === product.category_id) }
  }
  function response(config: InternalAxiosRequestConfig, status: number, payload: unknown): AxiosResponse {
    return { config, status, statusText: String(status), headers: {}, data: JSON.parse(JSON.stringify(payload)) }
  }
  function fail(config: InternalAxiosRequestConfig, status: number, message: string, errors?: Record<string, string[]>) : never {
    const result = response(config, status, { success: false, message, errors })
    throw new AxiosError(message, undefined, config, undefined, result)
  }
  return async config => {
    const match = /^\/(products|categories)(?:\/(\d+))?$/.exec(config.url || '')
    if (!match) return fail(config, 404, 'Recurso no encontrado')
    const [, resource, rawId] = match
    const id = rawId ? Number(rawId) : undefined
    const method = (config.method || 'get').toLowerCase()
    const payload = typeof config.data === 'string' ? JSON.parse(config.data) : (config.data || {})
    const ok = (value: unknown, message = 'Operación completada', status = 200) =>
      response(config, status, { success: true, message, data: value })

    if (resource === 'products') {
      const product = data.products.find(item => item.id === id)
      if (method === 'get') {
        if (id && !product) return fail(config, 404, 'Producto no encontrado')
        return ok(id && product ? productWithCategory(product) : data.products.map(productWithCategory))
      }
      if (method === 'post' || method === 'put') {
        if (method === 'put' && !product) return fail(config, 404, 'Producto no encontrado')
        const errors: Record<string, string[]> = {}
        if (typeof payload.name !== 'string' || payload.name.trim().length < 3) errors.name = ['El nombre debe tener al menos 3 caracteres.']
        if (!Number.isFinite(Number(payload.price)) || Number(payload.price) <= 0) errors.price = ['El precio debe ser mayor que cero.']
        if (!Number.isInteger(Number(payload.stock)) || Number(payload.stock) < 0) errors.stock = ['El stock debe ser un entero no negativo.']
        if (!data.categories.some(category => category.id === Number(payload.category_id))) errors.category_id = ['Selecciona una categoría válida.']
        if (Object.keys(errors).length) return fail(config, 422, 'Revisa los datos del producto', errors)
        const values = { name: payload.name.trim(), description: payload.description || null, price: Number(payload.price), stock: Number(payload.stock), category_id: Number(payload.category_id) }
        const item = product && method === 'put' ? Object.assign(product, values) : { id: Math.max(0, ...data.products.map(p => p.id)) + 1, ...values }
        if (method === 'post') data.products.push(item)
        save()
        return ok(productWithCategory(item), method === 'post' ? 'Producto creado' : 'Producto actualizado', method === 'post' ? 201 : 200)
      }
      if (method === 'delete' && id) {
        if (!product) return fail(config, 404, 'Producto no encontrado')
        data.products = data.products.filter(item => item.id !== id)
        save()
        return ok(null, 'Producto eliminado')
      }
    }
    if (resource === 'categories') {
      const category = data.categories.find(item => item.id === id)
      const withCount = (item: Category) => ({ ...item, products_count: data.products.filter(p => p.category_id === item.id).length })
      if (method === 'get') {
        if (id && !category) return fail(config, 404, 'Categoría no encontrada')
        return ok(id && category ? withCount(category) : data.categories.map(withCount))
      }
      if (method === 'post' || method === 'put') {
        if (method === 'put' && !category) return fail(config, 404, 'Categoría no encontrada')
        if (typeof payload.name !== 'string' || payload.name.trim().length < 3) return fail(config, 422, 'Revisa la categoría', { name: ['El nombre debe tener al menos 3 caracteres.'] })
        const values = { name: payload.name.trim(), description: payload.description || null }
        const item = category && method === 'put' ? Object.assign(category, values) : { id: Math.max(0, ...data.categories.map(c => c.id)) + 1, ...values }
        if (method === 'post') data.categories.push(item)
        save()
        return ok(withCount(item), method === 'post' ? 'Categoría creada' : 'Categoría actualizada', method === 'post' ? 201 : 200)
      }
      if (method === 'delete' && id) {
        if (!category) return fail(config, 404, 'Categoría no encontrada')
        if (data.products.some(p => p.category_id === id)) return fail(config, 422, 'La categoría tiene productos asociados')
        data.categories = data.categories.filter(item => item.id !== id)
        save()
        return ok(null, 'Categoría eliminada')
      }
    }
    return fail(config, 405, 'Método no permitido')
  }
}
