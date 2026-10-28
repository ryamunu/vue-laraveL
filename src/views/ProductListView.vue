<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useCategoryStore } from '@/stores/categoryStore'
import { useToast } from '@/utils/toast'
import { useRouter } from 'vue-router'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const productStore = useProductStore()
const categoryStore = useCategoryStore()
const toast = useToast()
const router = useRouter()

const showDeleteConfirm = ref<number | null>(null)
const searchQuery = ref('')

onMounted(() => {
  productStore.fetchProducts()
  categoryStore.fetchCategories()
})

function filteredProducts() {
  if (!searchQuery.value.trim()) return productStore.products
  const q = searchQuery.value.toLowerCase()
  return productStore.products.filter(p =>
    p.name.toLowerCase().includes(q) ||
    p.category?.name?.toLowerCase().includes(q)
  )
}

function stockStatus(stock: number) {
  if (stock === 0) return { color: 'bg-[#71717A]', text: `0 agotado`, class: 'text-on-surface-variant' }
  if (stock < 10) return { color: 'bg-error', text: `${stock} bajo stock`, class: 'text-on-surface font-medium' }
  if (stock < 20) return { color: 'bg-[#F59E0B]', text: `${stock} bajo stock`, class: 'text-on-surface font-medium' }
  return { color: 'bg-[#22C55E]', text: `${stock} en stock`, class: '' }
}

async function handleDelete(id: number) {
  const success = await productStore.deleteProduct(id)
  showDeleteConfirm.value = null
  if (success) {
    toast.success(productStore.successMessage || 'Producto eliminado')
  } else {
    toast.error(productStore.error || 'Error al eliminar')
  }
}
</script>

<template>
  <div id="product-list-view">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 pt-2">
      <div class="flex flex-col gap-1">
        <div class="flex items-center gap-2.5">
          <h1 class="text-headline-lg text-on-surface tracking-tight leading-none">Productos</h1>
          <span class="inline-flex items-center justify-center px-2 py-0.5 rounded-full bg-surface-container text-label-code text-on-surface-variant font-medium">{{ productStore.products.length }}</span>
        </div>
        <p class="text-body-md text-on-surface-variant">Administra el catálogo de productos, precios e inventario en tiempo real.</p>
      </div>
      <div class="flex items-center gap-3">
        <RouterLink to="/products/create" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary hover:bg-primary-container text-on-primary transition-all text-body-sm font-medium shadow-sm hover:shadow">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>Nuevo Producto</span>
        </RouterLink>
      </div>
    </div>

    <!-- Search Bar -->
    <div class="w-full bg-surface-container-lowest rounded-xl p-2.5 shadow-sm mb-6">
      <div class="relative flex-1 min-w-[280px]">
        <span class="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[18px] text-on-surface-variant pointer-events-none">search</span>
        <input
          v-model="searchQuery"
          class="w-full h-10 pl-10 pr-4 bg-surface-container-low/70 focus:bg-surface-container-lowest rounded-lg text-on-surface text-body-sm placeholder:text-on-surface-variant/70 focus:outline-none focus:ring-1 focus:ring-secondary transition-all"
          placeholder="Buscar por nombre o categoría..."
          type="text"
        />
      </div>
    </div>

    <LoadingSpinner v-if="productStore.loading && productStore.products.length === 0" />

    <div v-else-if="filteredProducts().length === 0" class="text-center py-12 text-on-surface-variant text-body-md">
      <p>No se encontraron productos.</p>
    </div>

    <!-- Table -->
    <div v-else class="w-full bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden">
      <div class="overflow-x-auto">
        <table class="w-full text-left border-collapse" id="productsTable">
          <thead>
            <tr class="bg-surface-container-low/60 text-on-surface-variant">
              <th class="py-3 px-5 text-label-caps tracking-wider font-semibold">Producto</th>
              <th class="py-3 px-5 text-label-caps tracking-wider font-semibold">Categoría</th>
              <th class="py-3 px-5 text-label-caps tracking-wider font-semibold">Precio</th>
              <th class="py-3 px-5 text-label-caps tracking-wider font-semibold">Inventario</th>
              <th class="py-3 px-5 text-label-caps tracking-wider font-semibold text-right">Acciones</th>
            </tr>
          </thead>
          <tbody class="text-on-surface">
            <tr
              v-for="product in filteredProducts()"
              :key="product.id"
              :class="['group hover:bg-surface-container-low/40 transition-colors cursor-default', product.stock === 0 ? 'opacity-85' : '']"
            >
              <td class="py-4 px-5">
                <div class="flex items-center gap-3.5">
                  <div class="flex flex-col min-w-0">
                    <span class="text-body-md font-medium text-on-surface tracking-tight truncate">{{ product.name }}</span>
                    <span class="text-label-code text-on-surface-variant tracking-normal">{{ product.description?.substring(0, 40) || '—' }}</span>
                  </div>
                </div>
              </td>
              <td class="py-4 px-5">
                <span class="inline-flex items-center px-2 py-0.5 rounded-full bg-surface-container text-body-sm text-on-surface-variant">{{ product.category?.name || '—' }}</span>
              </td>
              <td class="py-4 px-5">
                <span class="text-body-md font-medium text-on-surface tracking-tight">S/ {{ Number(product.price).toFixed(2) }}</span>
              </td>
              <td class="py-4 px-5">
                <span class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-container-low text-label-code">
                  <span :class="['w-1.5 h-1.5 rounded-full', stockStatus(product.stock).color]"></span>
                  <span :class="stockStatus(product.stock).class">{{ stockStatus(product.stock).text }}</span>
                </span>
              </td>
              <td class="py-4 px-5 text-right">
                <div class="inline-flex items-center justify-end gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                  <button @click="router.push({ name: 'product-edit', params: { id: product.id } })" class="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Editar">
                    <span class="material-symbols-outlined text-[18px]">edit</span>
                  </button>
                  <button
                    v-if="showDeleteConfirm !== product.id"
                    @click="showDeleteConfirm = product.id"
                    class="p-1.5 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors"
                    title="Eliminar"
                  >
                    <span class="material-symbols-outlined text-[18px]">delete</span>
                  </button>
                  <template v-else>
                    <button @click="handleDelete(product.id)" class="px-2 py-1 rounded-lg bg-error text-on-error text-label-code font-medium">Sí</button>
                    <button @click="showDeleteConfirm = null" class="px-2 py-1 rounded-lg bg-surface-container text-on-surface text-label-code font-medium">No</button>
                  </template>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>
