<script setup lang="ts">
import { onMounted, ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProductStore } from '@/stores/productStore'
import { useCategoryStore } from '@/stores/categoryStore'
import { useToast } from '@/utils/toast'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const route = useRoute()
const router = useRouter()
const productStore = useProductStore()
const categoryStore = useCategoryStore()
const toast = useToast()

const isEdit = computed(() => !!route.params.id)
const pageTitle = computed(() => isEdit.value ? 'Editar Producto' : 'Nuevo Producto')

const form = ref({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  category_id: 0,
})

const localErrors = ref<Record<string, string>>({})
const nameCounter = computed(() => form.value.name.length)
const descCounter = computed(() => form.value.description.length)

onMounted(async () => {
  await categoryStore.fetchCategories()
  if (isEdit.value) {
    const id = Number(route.params.id)
    await productStore.fetchProduct(id)
    if (productStore.currentProduct) {
      form.value = {
        name: productStore.currentProduct.name,
        description: productStore.currentProduct.description || '',
        price: Number(productStore.currentProduct.price),
        stock: productStore.currentProduct.stock,
        category_id: productStore.currentProduct.category_id,
      }
    }
  }
})

function validateForm(): boolean {
  localErrors.value = {}
  let valid = true
  if (!form.value.name.trim()) { localErrors.value.name = 'Campo obligatorio. Mínimo 3 caracteres.'; valid = false }
  if (!form.value.price || form.value.price <= 0) { localErrors.value.price = 'El precio debe ser mayor que 0.'; valid = false }
  if (form.value.stock < 0) { localErrors.value.stock = 'El stock no puede ser negativo.'; valid = false }
  if (!form.value.category_id) { localErrors.value.category_id = 'Debes seleccionar una categoría.'; valid = false }
  return valid
}

async function handleSubmit() {
  if (!validateForm()) { toast.error('Por favor corrige los errores del formulario'); return }
  const payload = { name: form.value.name, description: form.value.description || undefined, price: form.value.price, stock: form.value.stock, category_id: form.value.category_id }
  let success: boolean
  if (isEdit.value) { success = await productStore.updateProduct(Number(route.params.id), payload) }
  else { success = await productStore.createProduct(payload) }
  if (success) { toast.success(productStore.successMessage || 'Operación exitosa'); router.push({ name: 'products' }) }
  else {
    if (productStore.validationErrors) { for (const [key, msgs] of Object.entries(productStore.validationErrors)) { localErrors.value[key] = msgs[0] || '' } }
    toast.error(productStore.error || 'Error al guardar el producto')
  }
}

function fieldError(field: string): string { return localErrors.value[field] || '' }
</script>

<template>
  <div id="product-form-view">
    <!-- Breadcrumb -->
    <div class="flex items-center justify-between py-4 mb-2">
      <div class="flex items-center gap-2 text-body-sm text-on-surface-variant">
        <RouterLink to="/products" class="hover:text-on-surface transition-colors">Productos</RouterLink>
        <span class="material-symbols-outlined text-[14px] text-outline-variant">chevron_right</span>
        <span class="text-on-surface font-medium">{{ pageTitle }}</span>
      </div>
    </div>

    <!-- Title -->
    <div class="mb-8">
      <h1 class="text-headline-lg text-on-surface tracking-tight">{{ pageTitle }}</h1>
      <p class="text-body-md text-on-surface-variant mt-1">Completa los datos del producto para el catálogo de Overskull.</p>
    </div>

    <LoadingSpinner v-if="productStore.loading && isEdit && !productStore.currentProduct" />

    <!-- Form -->
    <form v-else class="flex flex-col gap-8" @submit.prevent="handleSubmit" id="productForm" novalidate>
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <!-- Left: Main Info -->
        <div class="lg:col-span-7 flex flex-col gap-6">
          <div class="bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <div class="flex items-center justify-between pb-2">
              <span class="text-label-caps text-on-surface-variant tracking-wider">01 / Información Principal</span>
              <span class="text-label-code text-on-surface-variant">Requerido *</span>
            </div>

            <!-- Name -->
            <div class="flex flex-col gap-1.5">
              <label for="prodName" class="text-body-sm font-medium text-on-surface flex items-center justify-between">
                <span>Nombre del Producto <span class="text-error">*</span></span>
                <span class="text-label-code text-on-surface-variant opacity-70">{{ nameCounter }}/80</span>
              </label>
              <input
                id="prodName" v-model="form.name" maxlength="80" type="text"
                :class="['w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all', fieldError('name') ? 'shadow-[0_0_0_2px_rgba(186,26,26,0.8)]' : '']"
                placeholder="ej. Camiseta Overskull Acid Wash"
              />
              <div v-if="fieldError('name')" class="flex items-center gap-1.5 text-label-code text-error mt-0.5">
                <span class="material-symbols-outlined text-[14px]">error</span>
                <span>{{ fieldError('name') }}</span>
              </div>
            </div>

            <!-- Description -->
            <div class="flex flex-col gap-1.5">
              <label for="prodDesc" class="text-body-sm font-medium text-on-surface flex items-center justify-between">
                <span>Descripción Detallada</span>
                <span class="text-label-code text-on-surface-variant opacity-70">{{ descCounter }}/500</span>
              </label>
              <textarea
                id="prodDesc" v-model="form.description" maxlength="500" rows="4"
                class="w-full p-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all resize-none"
                placeholder="Composición, materiales, corte, etc..."
              ></textarea>
            </div>

            <!-- Category -->
            <div class="flex flex-col gap-1.5">
              <label for="prodCategory" class="text-body-sm font-medium text-on-surface">
                <span>Categoría <span class="text-error">*</span></span>
              </label>
              <div class="relative">
                <select
                  id="prodCategory" v-model="form.category_id"
                  :class="['w-full h-11 px-3.5 pr-10 rounded-lg bg-surface-container-low text-on-surface text-body-md appearance-none focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all cursor-pointer', fieldError('category_id') ? 'shadow-[0_0_0_2px_rgba(186,26,26,0.8)]' : '']"
                >
                  <option :value="0" disabled>Selecciona una categoría</option>
                  <option v-for="cat in categoryStore.categories" :key="cat.id" :value="cat.id">{{ cat.name }}</option>
                </select>
                <div class="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-on-surface-variant">
                  <span class="material-symbols-outlined text-[20px]">expand_more</span>
                </div>
              </div>
              <div v-if="fieldError('category_id')" class="flex items-center gap-1.5 text-label-code text-error mt-0.5">
                <span class="material-symbols-outlined text-[14px]">error</span>
                <span>{{ fieldError('category_id') }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Right: Pricing & Stock -->
        <div class="lg:col-span-5 flex flex-col gap-6">
          <div class="bg-surface-container-lowest rounded-xl p-8 shadow-sm flex flex-col gap-6">
            <div class="flex items-center justify-between pb-2">
              <span class="text-label-caps text-on-surface-variant tracking-wider">02 / Precio e Inventario</span>
            </div>

            <!-- Price -->
            <div class="flex flex-col gap-1.5">
              <label for="prodPrice" class="text-body-sm font-medium text-on-surface">
                Precio Base (S/) <span class="text-error">*</span>
              </label>
              <div class="relative">
                <span class="absolute left-3.5 top-1/2 -translate-y-1/2 text-on-surface-variant text-body-md pointer-events-none">S/</span>
                <input
                  id="prodPrice" v-model.number="form.price" type="number" step="0.01" min="0.01"
                  :class="['w-full h-11 pl-10 pr-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all', fieldError('price') ? 'shadow-[0_0_0_2px_rgba(186,26,26,0.8)]' : '']"
                  placeholder="0.00"
                />
              </div>
              <div v-if="fieldError('price')" class="flex items-center gap-1.5 text-label-code text-error mt-0.5">
                <span class="material-symbols-outlined text-[14px]">error</span>
                <span>{{ fieldError('price') }}</span>
              </div>
            </div>

            <!-- Stock -->
            <div class="flex flex-col gap-1.5">
              <label for="prodStock" class="text-body-sm font-medium text-on-surface">
                Unidades en Inventario <span class="text-error">*</span>
              </label>
              <input
                id="prodStock" v-model.number="form.stock" type="number" min="0"
                :class="['w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all', fieldError('stock') ? 'shadow-[0_0_0_2px_rgba(186,26,26,0.8)]' : '']"
                placeholder="0"
              />
              <div v-if="fieldError('stock')" class="flex items-center gap-1.5 text-label-code text-error mt-0.5">
                <span class="material-symbols-outlined text-[14px]">error</span>
                <span>{{ fieldError('stock') }}</span>
              </div>
            </div>
          </div>

          <!-- Actions Card -->
          <div class="bg-surface-container-lowest rounded-xl p-6 shadow-sm flex flex-col gap-4">
            <button type="submit" :disabled="productStore.loading" class="w-full h-11 px-4 rounded-lg bg-primary text-on-primary text-body-sm font-medium hover:bg-inverse-surface transition-all shadow-sm disabled:opacity-50">
              {{ productStore.loading ? 'Guardando...' : (isEdit ? 'Actualizar Producto' : 'Crear Producto') }}
            </button>
            <button type="button" @click="router.push({ name: 'products' })" class="w-full h-11 px-4 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-body-sm font-medium transition-all">
              Cancelar
            </button>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
