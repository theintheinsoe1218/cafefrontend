<template>
  <div class="suggestions-container">
    <div class="d-flex align-center mb-3">
      <v-avatar color="primary" size="32" class="mr-2">
        <v-icon color="white" size="small">mdi-robot</v-icon>
      </v-avatar>
      <span class="text-subtitle-2 font-weight-bold">Smart Suggestions</span>
    </div>

    <div class="suggestion-list">
      <v-card
        v-for="suggestion in suggestions"
        :key="suggestion.id"
        variant="tonal"
        color="primary"
        rounded="lg"
        class="suggestion-item mr-3 flex-shrink-0 cursor-pointer"
        @click="$emit('add', suggestion)"
      >
        <div class="pa-3 d-flex align-center">
          <v-img :src="suggestion.image" width="40" height="40" cover rounded="sm" class="mr-3"></v-img>
          <div>
            <div class="text-caption font-weight-bold">{{ suggestion.name }}</div>
            <div class="text-caption">+ ${{ suggestion.price.toFixed(2) }}</div>
          </div>
        </div>
      </v-card>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { usePosStore } from '@/stores/pos'

const store = usePosStore()
const emit = defineEmits(['add'])

const suggestions = computed(() => {
  // Logic: Recommend snacks or desserts if cart has coffee
  const hasCoffee = store.cart.some(item => item.category === 'Coffee')
  if (hasCoffee) {
    return store.products.filter(p => p.category === 'Snacks' || p.category === 'Dessert').slice(0, 3)
  }
  return store.products.filter(p => p.category === 'Coffee').slice(0, 3)
})
</script>

<style scoped>
.suggestion-list {
  display: flex;
  overflow-x: auto;
  padding-bottom: 8px;
}
.suggestion-item {
  min-width: 180px;
  border: 1px dashed rgba(var(--v-theme-primary), 0.3);
}
.suggestion-list::-webkit-scrollbar {
  height: 4px;
}
</style>
