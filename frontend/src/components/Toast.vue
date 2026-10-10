<template>
  <transition name="toast-fade">
    <div v-if="visible" :class="['toast', type]" @mouseenter="pause" @mouseleave="resume">
      <div class="toast-content">
        <strong v-if="type === 'success'">✓</strong>
        <strong v-else>⚠</strong>
        <span class="toast-message">{{ message }}</span>
        <button class="toast-close" @click="close">✕</button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, watch, onBeforeUnmount } from 'vue'

// компонент тостов (уведомлений)
const props = defineProps({
  message: { type: String, default: '' },
  type: { type: String, default: 'info' },
  duration: { type: Number, default: 4000 }
})
const emit = defineEmits(['close'])

const visible = ref(false)
let timer = null

watch(() => props.message, (v) => {
  if (v) {
    visible.value = true
    startTimer()
  } else {
    visible.value = false
    clearTimer()
  }
})

function startTimer() {
  clearTimer()
  timer = setTimeout(() => {
    close()
  }, props.duration)
}

function clearTimer() {
  if (timer) {
    clearTimeout(timer)
    timer = null
  }
}

function pause() {
  clearTimer()
}

function resume() {
  startTimer()
}

function close() {
  visible.value = false
  emit('close')
}

onBeforeUnmount(() => clearTimer())
</script>

<style scoped>
.toast {
  position: fixed;
  top: 20px;
  right: 20px;
  min-width: 280px;
  z-index: 1000;
  box-shadow: 0 8px 24px rgba(15, 23, 42, 0.12);
  border-radius: 8px;
  overflow: hidden;
}

.toast .toast-content {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
}

.toast.success {
  background: linear-gradient(90deg, #ecfdf5, #d1fae5);
  border: 1px solid #10b981;
  color: #065f46;
}

.toast.error {
  background: linear-gradient(90deg, #fff1f2, #fee2e2);
  border: 1px solid #ef4444;
  color: #991b1b;
}

.toast .toast-message {
  flex: 1;
}

.toast .toast-close {
  background: transparent;
  border: none;
  font-size: 1rem;
  cursor: pointer;
  color: inherit;
}

.toast-fade-enter-from,
.toast-fade-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}

.toast-fade-enter-active,
.toast-fade-leave-active {
  transition: all 240ms ease;
}
</style>