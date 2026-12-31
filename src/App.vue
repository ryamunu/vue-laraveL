<script setup lang="ts">
import { useRoute } from 'vue-router'
import ToastNotification from '@/components/ToastNotification.vue'
import { resetDemo } from '@/services/demoAdapter'

const route = useRoute()
const isDemo = import.meta.env.MODE === 'demo'

function isActive(path: string): boolean {
  const name = String(route.name || '')
  if (path === 'dashboard') return name === 'dashboard'
  if (path === 'productos') return name === 'products' || name.startsWith('product')
  if (path === 'categorias') return name === 'categories'
  return false
}
</script>

<template>
  <div id="app-layout" :class="{ 'demo-layout': isDemo }">
    <!-- Sidebar -->
    <aside class="fixed left-0 top-0 h-full w-64 bg-surface-container-lowest shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-50 flex flex-col justify-between pt-6 pb-6">
      <div class="flex flex-col gap-8">
        <!-- Brand -->
        <div class="px-6 flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span class="material-symbols-outlined text-on-primary text-[18px]">layers</span>
          </div>
          <div class="flex flex-col">
            <span class="text-headline-sm text-on-surface tracking-tight leading-none">Overskull</span>
            <span class="text-label-caps text-on-surface-variant tracking-wider mt-1">Store Ops</span>
          </div>
        </div>

        <!-- Nav -->
        <div class="px-3">
          <div class="px-3 mb-2 text-label-caps text-on-surface-variant tracking-wider">Gestión Principal</div>
          <nav class="flex flex-col gap-1">
            <RouterLink
              to="/"
              :class="['flex items-center gap-3 px-3 py-2 rounded transition-colors text-body-sm', isActive('dashboard') ? 'bg-surface-container text-on-surface font-medium' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface']"
            >
              <span class="material-symbols-outlined text-[18px]">grid_view</span>
              <span>Dashboard</span>
            </RouterLink>
            <RouterLink
              to="/products"
              :class="['flex items-center gap-3 px-3 py-2 rounded transition-colors text-body-sm', isActive('productos') ? 'bg-surface-container text-on-surface font-medium' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface']"
            >
              <span class="material-symbols-outlined text-[18px]">inventory_2</span>
              <span>Productos</span>
            </RouterLink>
            <RouterLink
              to="/categories"
              :class="['flex items-center gap-3 px-3 py-2 rounded transition-colors text-body-sm', isActive('categorias') ? 'bg-surface-container text-on-surface font-medium' : 'text-on-surface-variant hover:bg-surface-container hover:text-on-surface']"
            >
              <span class="material-symbols-outlined text-[18px]">category</span>
              <span>Categorías</span>
            </RouterLink>
          </nav>
        </div>
      </div>

      <!-- Sidebar Footer -->
      <div class="px-3 flex flex-col gap-4">
        <div class="px-3">
          <div class="mb-2 text-label-caps text-on-surface-variant tracking-wider">Desarrollo & Ops</div>
          <div v-if="!isDemo" class="flex flex-col gap-1">
            <a href="http://localhost:8000/api/documentation" target="_blank" class="flex items-center justify-between px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-body-sm">
              <span>API Docs</span>
              <span class="text-label-code text-on-surface-variant bg-surface-container px-1.5 py-0.5 rounded">v1.0</span>
            </a>
            <a href="http://localhost:8000/telescope" target="_blank" class="flex items-center justify-between px-3 py-2 rounded text-on-surface-variant hover:bg-surface-container hover:text-on-surface transition-colors text-body-sm">
              <span>Telemetría</span>
              <span class="material-symbols-outlined text-[15px] text-on-surface-variant">monitoring</span>
            </a>
          </div>
          <a v-else href="https://github.com/ryamunu/backend-laraveL" target="_blank" rel="noopener noreferrer" class="text-body-sm text-on-surface-variant hover:text-on-surface">
            Código de la API ↗
          </a>
        </div>
        <div class="mx-3 pt-3 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="w-1.5 h-1.5 rounded-full bg-secondary"></span>
            <span class="text-label-code text-on-surface-variant">Laravel 11 + Vue</span>
          </div>
          <span class="text-label-code text-on-surface-variant">prod-eu</span>
        </div>
      </div>
    </aside>

    <!-- Content Area -->
    <div class="pl-64">
      <!-- Top Header Bar -->
      <header class="fixed top-0 left-64 right-0 h-16 bg-surface/80 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] z-40 flex items-center justify-between px-8">
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-2 text-body-sm text-on-surface-variant">
            <span>Studio</span>
            <span class="material-symbols-outlined text-[14px]">chevron_right</span>
            <span class="text-on-surface font-medium">Store Operations</span>
          </div>
          <div class="h-4 w-px bg-surface-variant mx-2"></div>
          <div class="flex items-center gap-2 px-2.5 py-1 rounded bg-surface-container-low">
            <span class="w-1.5 h-1.5 rounded-full bg-[#22C55E]"></span>
            <span class="text-label-code text-on-surface-variant">{{ isDemo ? 'Datos de ejemplo' : 'API Online v1.0' }}</span>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <span class="material-symbols-outlined text-on-primary text-[18px]">person</span>
            </div>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="relative pt-16 bg-surface min-h-screen w-full px-8 pb-12">
        <div v-if="isDemo" class="demo-notice" role="note">
          <span>Demo interactiva · Los cambios se guardan solo en este navegador.</span>
          <button type="button" @click="resetDemo">Restablecer datos</button>
        </div>
        <div class="flex flex-col w-full">
          <RouterView />
        </div>
      </main>
    </div>

    <ToastNotification />
  </div>
</template>
