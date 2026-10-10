<template>
  <div class="seats">
    <button
      v-for="n in capacity"
      :key="n"
      :disabled="takenSet.has(n)"
      :class="{
        taken: takenSet.has(n),
        selected: selected === n
      }"
      @click="onSelect(n)"
    >
      {{ n }}
    </button>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  capacity: {
    type: Number,
    required: true
  },
  taken: {
    type: Array,
    default: () => []
  },
  selected: {
    type: Number,
    default: null
  }
})

const emit = defineEmits(['select'])

// множество занятых мест для быстрого поиска
const takenSet = computed(() => new Set(props.taken))

// выбор места, эмитим событие наверх
const onSelect = (n) => {
  if (takenSet.value.has(n)) return
  emit('select', n)
}
</script>

<style scoped>
.seats {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 0.4rem;

  /* ⭐ создаём проход */
  column-gap: 0.4rem;
}

/* 👉 увеличиваем gap между 3 и 4 местом */
.seats button:nth-child(6n + 4) {
  margin-left: 0.8rem;
}

button {
  aspect-ratio: 1 / 1;
  padding: 0;
  border-radius: 6px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  cursor: pointer;
  font-size: 0.75rem;
}

button.taken {
  background: #cbd5e1;
  color: #64748b;
  cursor: not-allowed;
}

button.selected {
  background: var(--primary);
  color: #ffffff;
  border-color: var(--primary);
}

/* 📱 мобильные */
@media (max-width: 640px) {
  .seats {
    grid-template-columns: repeat(4, 1fr);
  }

  /* убираем проход на мобилках */
  .seats button:nth-child(6n + 4) {
    margin-left: 0;
  }
}
</style>
