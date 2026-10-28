<script setup lang="ts">
import { onMounted, ref } from 'vue'
import { useCategoryStore } from '@/stores/categoryStore'
import { useToast } from '@/utils/toast'
import LoadingSpinner from '@/components/LoadingSpinner.vue'

const categoryStore = useCategoryStore()
const toast = useToast()

const showModal = ref(false)
const editingId = ref<number | null>(null)
const form = ref({ name: '', description: '' })
const showDeleteConfirm = ref<number | null>(null)
const searchQuery = ref('')

onMounted(() => { categoryStore.fetchCategories() })

function filteredCategories() {
  if (!searchQuery.value.trim()) return categoryStore.categories
  const q = searchQuery.value.toLowerCase()
  return categoryStore.categories.filter(c =>
    c.name.toLowerCase().includes(q) || (c.description || '').toLowerCase().includes(q)
  )
}

function openCreate() { editingId.value = null; form.value = { name: '', description: '' }; categoryStore.clearMessages(); showModal.value = true }
function openEdit(cat: any) { editingId.value = cat.id; form.value = { name: cat.name, description: cat.description || '' }; categoryStore.clearMessages(); showModal.value = true }
function closeModal() { showModal.value = false; editingId.value = null; categoryStore.clearMessages() }

async function handleSubmit() {
  if (!form.value.name.trim()) { toast.error('El campo nombre es requerido'); return }
  let success: boolean
  if (editingId.value) { success = await categoryStore.updateCategory(editingId.value, form.value) }
  else { success = await categoryStore.createCategory(form.value) }
  if (success) { toast.success(categoryStore.successMessage || 'Operación exitosa'); closeModal() }
  else if (categoryStore.error) { toast.error(categoryStore.error) }
}

async function handleDelete(id: number) {
  const success = await categoryStore.deleteCategory(id)
  showDeleteConfirm.value = null
  if (success) { toast.success(categoryStore.successMessage || 'Categoría eliminada') }
  else { toast.error(categoryStore.error || 'Error al eliminar') }
}

function fieldError(field: string): string { return categoryStore.validationErrors[field]?.[0] || '' }

const icons = ['dry_cleaning', 'checkroom', 'emoji_objects', 'toys', 'sports_esports', 'restaurant', 'spa', 'health_and_safety', 'diamond', 'devices']
function getCategoryIcon(index: number) { return icons[index % icons.length] }
</script>

<template>
  <div id="category-list-view">
    <!-- Header -->
    <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 pt-2">
      <div class="flex flex-col gap-1.5">
        <div class="flex items-center gap-2">
          <span class="text-label-caps text-on-surface-variant tracking-wider">Catálogo / Taxonomía</span>
          <span class="w-1 h-1 rounded-full bg-outline-variant"></span>
          <span class="text-label-code text-secondary font-medium">{{ categoryStore.categories.length }} Categorías Activas</span>
        </div>
        <h1 class="text-headline-lg text-on-surface tracking-tight">Categorías</h1>
        <p class="text-body-md text-on-surface-variant max-w-xl">
          Organiza las colecciones y taxonomía de productos. Estructura el catálogo para la sincronización.
        </p>
      </div>
      <div class="flex items-center gap-3">
        <div class="relative hidden sm:block">
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[17px] text-outline">search</span>
          <input v-model="searchQuery" class="h-9 pl-9 pr-3 rounded bg-surface-container-lowest text-on-surface text-body-sm placeholder:text-outline-variant shadow-sm focus:outline-none focus:ring-1 focus:ring-secondary w-56 transition-all" placeholder="Filtrar colección..." type="text" />
        </div>
        <button @click="openCreate" class="h-9 px-4 rounded bg-primary hover:bg-surface-variant text-on-primary hover:text-on-surface transition-all flex items-center gap-2 text-body-sm shadow-sm active:scale-[0.99]" type="button">
          <span class="material-symbols-outlined text-[18px]">add</span>
          <span>Nueva Categoría</span>
        </button>
      </div>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div class="p-5 bg-surface-container-lowest rounded-lg shadow-sm flex flex-col justify-between">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="text-label-caps">Total Categorías</span>
          <span class="material-symbols-outlined text-[18px] text-outline-variant">category</span>
        </div>
        <div class="mt-4 flex items-baseline gap-2">
          <span class="text-headline-md text-on-surface">{{ categoryStore.categories.length }}</span>
          <span class="text-body-sm text-on-surface-variant">activas</span>
        </div>
      </div>
      <div class="p-5 bg-surface-container-lowest rounded-lg shadow-sm flex flex-col justify-between">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="text-label-caps">Total Productos</span>
          <span class="material-symbols-outlined text-[18px] text-outline-variant">inventory_2</span>
        </div>
        <div class="mt-4 flex items-baseline gap-2">
          <span class="text-headline-md text-on-surface">{{ categoryStore.categories.reduce((s, c) => s + (c.products_count ?? 0), 0) }}</span>
          <span class="text-body-sm text-on-surface-variant">SKUs mapeados</span>
        </div>
      </div>
      <div class="p-5 bg-surface-container-lowest rounded-lg shadow-sm flex flex-col justify-between">
        <div class="flex items-center justify-between text-on-surface-variant">
          <span class="text-label-caps">Estado de Catálogo</span>
          <span class="material-symbols-outlined text-[18px] text-outline-variant">check_circle</span>
        </div>
        <div class="mt-4 flex items-center gap-2">
          <span class="w-2 h-2 rounded-full bg-[#22C55E]"></span>
          <span class="text-body-sm text-on-surface font-medium">Sincronizado</span>
          <span class="text-label-code text-on-surface-variant ml-auto">100% OK</span>
        </div>
      </div>
    </div>

    <LoadingSpinner v-if="categoryStore.loading && categoryStore.categories.length === 0" />

    <!-- Category Cards -->
    <div v-else class="flex flex-col gap-3">
      <div
        v-for="(cat, i) in filteredCategories()"
        :key="cat.id"
        class="bg-surface-container-lowest hover:bg-surface-bright rounded-lg shadow-sm transition-all p-6 group flex flex-col lg:flex-row lg:items-center justify-between gap-6"
      >
        <div class="flex items-start sm:items-center gap-5 min-w-0">
          <div class="w-12 h-12 rounded-lg bg-surface-container-low flex items-center justify-center shrink-0 text-on-surface">
            <span class="material-symbols-outlined text-[22px]">{{ getCategoryIcon(i) }}</span>
          </div>
          <div class="flex flex-col min-w-0">
            <div class="flex items-center gap-3 flex-wrap">
              <h3 class="text-headline-sm text-on-surface truncate">{{ cat.name }}</h3>
              <div class="flex items-center gap-1.5 px-2 py-0.5 rounded bg-surface-container-low">
                <span class="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
                <span class="text-label-caps text-on-surface-variant">Activa</span>
              </div>
            </div>
            <p class="text-body-sm text-on-surface-variant mt-1 line-clamp-1">
              {{ cat.description || 'Sin descripción' }}
            </p>
          </div>
        </div>
        <div class="flex items-center justify-between lg:justify-end gap-8 pt-4 lg:pt-0 border-t border-surface-container lg:border-t-0 shrink-0">
          <div class="flex items-center gap-8">
            <div class="flex flex-col text-left lg:text-right">
              <span class="text-headline-sm text-on-surface font-medium leading-none">{{ cat.products_count ?? 0 }}</span>
              <span class="text-label-code text-on-surface-variant mt-1">Productos</span>
            </div>
          </div>
          <div class="flex items-center gap-1.5 opacity-70 group-hover:opacity-100 transition-opacity">
            <button @click="openEdit(cat)" class="p-2 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors" title="Editar">
              <span class="material-symbols-outlined text-[18px]">edit</span>
            </button>
            <button
              v-if="showDeleteConfirm !== cat.id"
              @click="showDeleteConfirm = cat.id"
              class="p-2 rounded-lg text-on-surface-variant hover:text-error hover:bg-error-container/50 transition-colors" title="Eliminar"
            >
              <span class="material-symbols-outlined text-[18px]">delete</span>
            </button>
            <template v-else>
              <button @click="handleDelete(cat.id)" class="px-3 py-1.5 rounded-lg bg-error text-on-error text-label-code font-medium">Confirmar</button>
              <button @click="showDeleteConfirm = null" class="px-3 py-1.5 rounded-lg bg-surface-container text-on-surface text-label-code font-medium">Cancelar</button>
            </template>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Create/Edit -->
    <Teleport to="body">
      <div v-if="showModal" class="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-[1000]" @click.self="closeModal">
        <div class="bg-surface-container-lowest rounded-xl w-[90%] max-w-[480px] shadow-[0_24px_48px_-12px_rgba(0,0,0,0.08)] animate-[modalIn_0.2s_ease]" id="category-form-modal">
          <div class="flex items-center justify-between px-6 py-5 border-b border-surface-container">
            <div>
              <h2 class="text-headline-sm text-on-surface">{{ editingId ? 'Editar Categoría' : 'Nueva Categoría' }}</h2>
              <p class="text-body-sm text-on-surface-variant mt-0.5">{{ editingId ? 'Modifica los datos de la categoría' : 'Añade una nueva categoría al catálogo' }}</p>
            </div>
            <button @click="closeModal" class="p-1.5 rounded-lg text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors">
              <span class="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>
          <form class="px-6 py-6 flex flex-col gap-5" @submit.prevent="handleSubmit">
            <div class="flex flex-col gap-1.5">
              <label for="cat-name" class="text-body-sm font-medium text-on-surface">Nombre <span class="text-error">*</span></label>
              <input
                id="cat-name" v-model="form.name" type="text"
                :class="['w-full h-11 px-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all', fieldError('name') ? 'shadow-[0_0_0_2px_rgba(186,26,26,0.8)]' : '']"
                placeholder="ej. Camisetas & Tops"
              />
              <div v-if="fieldError('name')" class="flex items-center gap-1.5 text-label-code text-error mt-0.5">
                <span class="material-symbols-outlined text-[14px]">error</span>
                <span>{{ fieldError('name') }}</span>
              </div>
            </div>
            <div class="flex flex-col gap-1.5">
              <label for="cat-description" class="text-body-sm font-medium text-on-surface">Descripción</label>
              <textarea
                id="cat-description" v-model="form.description" rows="3"
                class="w-full p-3.5 rounded-lg bg-surface-container-low text-on-surface text-body-md placeholder:text-on-surface-variant/50 focus:bg-surface-container-lowest focus:outline-none focus:shadow-[0_0_0_2px_rgba(0,0,0,0.8)] transition-all resize-none"
                placeholder="Descripción de la categoría..."
              ></textarea>
            </div>
            <div class="flex items-center justify-end gap-3 pt-2">
              <button type="button" @click="closeModal" class="h-10 px-4 rounded-lg bg-surface-container hover:bg-surface-container-high text-on-surface text-body-sm font-medium transition-all">Cancelar</button>
              <button type="submit" :disabled="categoryStore.loading" class="h-10 px-5 rounded-lg bg-primary text-on-primary text-body-sm font-medium hover:bg-inverse-surface transition-all shadow-sm disabled:opacity-50">
                {{ categoryStore.loading ? 'Guardando...' : (editingId ? 'Actualizar' : 'Crear Categoría') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<style>
@keyframes modalIn {
  from { transform: scale(0.95); opacity: 0; }
  to   { transform: scale(1);    opacity: 1; }
}
</style>
