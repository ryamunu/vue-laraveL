<script setup lang="ts">
import { useToast } from '@/utils/toast'

const { toasts, removeToast } = useToast()
</script>

<template>
  <div class="fixed bottom-6 right-8 z-[9999] flex flex-col gap-2 max-w-[400px]" id="toast-container">
    <TransitionGroup name="toast">
      <div
        v-for="toast in toasts"
        :key="toast.id"
        :class="[
          'flex items-center gap-3 px-4 py-3 rounded-xl shadow-xl cursor-pointer transition-all',
          toast.type === 'success' ? 'bg-primary text-on-primary' : '',
          toast.type === 'error' ? 'bg-error text-on-error' : '',
          toast.type === 'warning' ? 'bg-[#F59E0B] text-white' : '',
          toast.type === 'info' ? 'bg-secondary text-on-secondary' : '',
        ]"
        @click="removeToast(toast.id)"
      >
        <div :class="[
          'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0',
          toast.type === 'success' ? 'bg-secondary' : 'bg-white/20',
        ]">
          <span class="material-symbols-outlined text-[14px]" :class="toast.type === 'success' ? 'text-on-secondary' : 'text-white'">
            {{ toast.type === 'success' ? 'check' : toast.type === 'error' ? 'close' : toast.type === 'warning' ? 'warning' : 'info' }}
          </span>
        </div>
        <div class="flex flex-col">
          <span class="text-body-sm font-medium leading-tight">{{ toast.message }}</span>
          <span class="text-label-code opacity-70 leading-none mt-0.5">Sincronizado vía API REST</span>
        </div>
        <button class="ml-2 opacity-70 hover:opacity-100 transition-opacity flex items-center" @click.stop="removeToast(toast.id)">
          <span class="material-symbols-outlined text-[16px]">close</span>
        </button>
      </div>
    </TransitionGroup>
  </div>
</template>

<style>
.toast-enter-active { animation: toastSlideIn 0.3s ease; }
.toast-leave-active { animation: toastSlideOut 0.3s ease; }

@keyframes toastSlideIn {
  from { transform: translateY(1rem); opacity: 0; }
  to   { transform: translateY(0);    opacity: 1; }
}
@keyframes toastSlideOut {
  from { transform: translateY(0);    opacity: 1; }
  to   { transform: translateY(1rem); opacity: 0; }
}
</style>
