<script setup lang="ts">
import { onMounted, computed } from 'vue'
import { useProductStore } from '@/stores/productStore'
import { useCategoryStore } from '@/stores/categoryStore'
import LoadingSpinner from '@/components/LoadingSpinner.vue'
const isDemo = import.meta.env.MODE === 'demo'

const productStore = useProductStore()
const categoryStore = useCategoryStore()

onMounted(() => {
  productStore.fetchProducts()
  categoryStore.fetchCategories()
})

const totalProducts = computed(() => productStore.products.length)
const totalCategories = computed(() => categoryStore.categories.length)
const totalStock = computed(() => productStore.products.reduce((sum, p) => sum + p.stock, 0))
const lowStockProducts = computed(() => productStore.products.filter(p => p.stock < 10))
const inventoryValue = computed(() => {
  return productStore.products.reduce((sum, p) => sum + (Number(p.price) * p.stock), 0).toLocaleString('es-PE', { minimumFractionDigits: 0 })
})
</script>

<template>
  <div id="dashboard-view">
    <!-- Header -->
    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pt-2">
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center gap-2">
          <span class="text-label-caps text-on-surface-variant tracking-wider">Centro de Control</span>
          <span class="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span class="text-label-code text-on-surface-variant">v1.0</span>
        </div>
        <h1 class="text-headline-lg text-on-surface tracking-tight">Dashboard</h1>
        <p class="text-body-md text-on-surface-variant max-w-xl">
          Métricas clave y estado operativo general del catálogo comercial Overskull.
        </p>
      </div>
      <div class="flex items-center gap-3">
        <RouterLink to="/categories" class="group flex items-center gap-2 px-3.5 py-2 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface transition-all duration-150 text-body-sm">
          <span class="material-symbols-outlined text-[17px] text-on-surface-variant group-hover:text-on-surface transition-colors">folder_open</span>
          <span>+ Nueva Categoría</span>
        </RouterLink>
        <RouterLink to="/products/create" class="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-on-primary hover:bg-inverse-surface shadow-sm transition-all duration-150 text-body-sm font-medium">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>+ Nuevo Producto</span>
        </RouterLink>
      </div>
    </div>

    <LoadingSpinner v-if="productStore.loading && productStore.products.length === 0" />

    <template v-else>
      <!-- Stat Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
        <div class="bg-surface-container-lowest rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col justify-between h-36 hover:shadow-md transition-shadow duration-200">
          <div class="flex items-center justify-between text-on-surface-variant">
            <span class="text-label-caps tracking-wider">Total Productos</span>
            <span class="material-symbols-outlined text-[18px]">inventory_2</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[2.25rem] leading-none text-on-surface font-semibold tracking-tight">{{ totalProducts }}</span>
            <div class="flex items-center gap-1.5 pt-1">
              <span class="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
              <span class="text-label-code text-on-surface-variant">en catálogo activo</span>
            </div>
          </div>
        </div>

        <div class="bg-surface-container-lowest rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col justify-between h-36 hover:shadow-md transition-shadow duration-200">
          <div class="flex items-center justify-between text-on-surface-variant">
            <span class="text-label-caps tracking-wider">Valor Inventario</span>
            <span class="material-symbols-outlined text-[18px]">payments</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[2.25rem] leading-none text-on-surface font-semibold tracking-tight">S/ {{ inventoryValue }}</span>
            <div class="flex items-center gap-1.5 pt-1">
              <span class="text-label-code text-on-surface-variant">Valor neto consolidado</span>
            </div>
          </div>
        </div>

        <div class="bg-surface-container-lowest rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col justify-between h-36 hover:shadow-md transition-shadow duration-200">
          <div class="flex items-center justify-between text-on-surface-variant">
            <span class="text-label-caps tracking-wider">Categorías Activas</span>
            <span class="material-symbols-outlined text-[18px]">style</span>
          </div>
          <div class="flex flex-col gap-1">
            <span class="text-[2.25rem] leading-none text-on-surface font-semibold tracking-tight">{{ totalCategories }}</span>
            <div class="flex items-center gap-1.5 pt-1">
              <span class="text-label-code text-on-surface-variant">100% asociadas al catálogo</span>
            </div>
          </div>
        </div>

        <div class="bg-surface-container-lowest rounded-xl p-5 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col justify-between h-36 hover:shadow-md transition-shadow duration-200">
          <div class="flex items-center justify-between text-on-surface-variant">
            <span class="text-label-caps tracking-wider">Stock Crítico</span>
            <div v-if="lowStockProducts.length > 0" class="flex items-center gap-1 px-2 py-0.5 rounded bg-surface-container text-error">
              <span class="w-1.5 h-1.5 rounded-full bg-error animate-pulse"></span>
              <span class="text-label-code font-semibold">Atención</span>
            </div>
          </div>
          <div class="flex flex-col gap-1">
            <div class="flex items-baseline gap-2">
              <span :class="['text-[2.25rem] leading-none font-semibold tracking-tight', lowStockProducts.length > 0 ? 'text-error' : 'text-on-surface']">{{ lowStockProducts.length }}</span>
              <span class="text-body-sm text-on-surface-variant">ítems</span>
            </div>
            <div class="flex items-center gap-1.5 pt-1">
              <span class="text-label-code text-on-surface-variant">Bajo umbral de 10 unidades</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Low Stock Products -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-10">
        <div class="lg:col-span-7 flex flex-col gap-4" v-if="lowStockProducts.length > 0">
          <div class="flex items-center justify-between px-1">
            <div class="flex items-center gap-3">
              <h2 class="text-headline-sm text-on-surface">Productos con Stock Bajo</h2>
              <span class="text-label-code bg-surface-container text-on-surface-variant px-2 py-0.5 rounded">{{ lowStockProducts.length }} alertas</span>
            </div>
            <RouterLink to="/products" class="text-body-sm text-on-surface-variant hover:text-on-surface transition-colors flex items-center gap-1">
              <span>Ver todo el inventario</span>
              <span class="material-symbols-outlined text-[15px]">arrow_forward</span>
            </RouterLink>
          </div>
          <div class="bg-surface-container-lowest rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.03)] overflow-hidden">
            <div class="grid grid-cols-12 px-6 py-3.5 bg-surface-container-low text-label-caps text-on-surface-variant tracking-wider">
              <span class="col-span-6">Producto</span>
              <span class="col-span-3 text-right">Existencias</span>
              <span class="col-span-3 text-right">Acción</span>
            </div>
            <div class="divide-y divide-surface-container-low">
              <div v-for="product in lowStockProducts" :key="product.id" class="grid grid-cols-12 items-center px-6 py-4 hover:bg-surface-bright transition-colors group">
                <div class="col-span-6 flex items-center gap-3 min-w-0 pr-4">
                  <div class="flex flex-col min-w-0">
                    <span class="text-body-sm font-medium text-on-surface truncate group-hover:text-primary">{{ product.name }}</span>
                    <span class="text-label-code text-on-surface-variant">{{ product.category?.name || '—' }}</span>
                  </div>
                </div>
                <div class="col-span-3 text-right">
                  <span class="inline-flex items-center gap-1.5 text-label-code font-semibold px-2 py-1 rounded bg-surface-container-high text-error">
                    <span class="w-1 h-1 rounded-full bg-error"></span>
                    {{ product.stock }} uds
                  </span>
                </div>
                <div class="col-span-3 flex items-center justify-end gap-2">
                  <RouterLink :to="{ name: 'product-edit', params: { id: product.id } }" class="p-1 rounded text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Editar">
                    <span class="material-symbols-outlined text-[16px]">edit</span>
                  </RouterLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Recent Products -->
        <div :class="lowStockProducts.length > 0 ? 'lg:col-span-5' : 'lg:col-span-12'" class="flex flex-col gap-4">
          <div class="flex items-center justify-between px-1">
            <div class="flex items-center gap-2">
              <h2 class="text-headline-sm text-on-surface">Productos Recientes</h2>
              <span class="material-symbols-outlined text-[16px] text-on-surface-variant">history</span>
            </div>
          </div>
          <div class="bg-surface-container-lowest rounded-xl p-6 shadow-[0_1px_4px_rgba(0,0,0,0.03)] flex flex-col gap-4">
            <div v-for="(product, i) in productStore.products.slice(0, 5)" :key="product.id">
              <div class="flex gap-4 items-start">
                <div class="w-8 h-8 rounded-full bg-surface-container-low flex items-center justify-center shrink-0 mt-0.5">
                  <span class="material-symbols-outlined text-[16px] text-on-surface">inventory_2</span>
                </div>
                <div class="flex flex-col min-w-0 flex-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-body-sm text-on-surface">
                      <strong class="font-medium text-on-surface">{{ product.name }}</strong>
                    </span>
                    <span class="text-label-code text-on-surface-variant shrink-0">${{ Number(product.price).toFixed(2) }}</span>
                  </div>
                  <p class="text-body-sm text-on-surface-variant">
                    {{ product.category?.name || '—' }} · Stock: {{ product.stock }}
                  </p>
                </div>
              </div>
              <div v-if="i < Math.min(productStore.products.length, 5) - 1" class="w-full h-px bg-surface-container-low mt-4"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Status Bar -->
      <div class="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-3 rounded-lg bg-surface-container-low text-on-surface-variant">
        <div class="flex items-center gap-3">
          <div class="flex items-center gap-1.5 text-label-code">
            <span class="w-2 h-2 rounded-full bg-[#22C55E]"></span>
            <span class="text-on-surface font-medium">{{ isDemo ? 'Simulador local activo' : 'Estado de API: 200 OK' }}</span>
          </div>
          <span class="text-outline-variant">•</span>
          <div class="flex items-center gap-1.5 text-label-code">
            <span class="material-symbols-outlined text-[14px]">visibility</span>
            <span>{{ isDemo ? 'Sin conexión al servidor' : 'Laravel Telescope activo' }}</span>
          </div>
        </div>
        <a :href="isDemo ? 'https://github.com/ryamunu/backend-laraveL' : 'http://localhost:8000/api/documentation'" target="_blank" rel="noopener noreferrer" class="text-label-code text-on-surface-variant hover:text-on-surface flex items-center gap-1.5 transition-colors">
          <span>{{ isDemo ? 'Código del backend' : 'Swagger API Docs' }}</span>
          <span class="px-1.5 py-0.5 rounded bg-surface-container text-[10px]">/api/docs</span>
          <span class="material-symbols-outlined text-[13px]">arrow_outward</span>
        </a>
      </div>
    </template>
  </div>
</template>
