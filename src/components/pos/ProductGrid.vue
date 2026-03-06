<template>
  <div class="product-selection">
    <div class="px-4 pt-4 pb-3 d-flex align-center bg-surface" style="border-bottom: 1px solid rgba(0,0,0,0.06)">
      <v-text-field
        v-model="search"
        prepend-inner-icon="mdi-magnify"
        label="Search products..."
        variant="solo-filled"
        flat
        hide-details
        rounded="lg"
        class="mr-4"
      ></v-text-field>
      
      <v-chip-group
        v-model="store.activeCategory"
        selected-class="bg-primary"
        mandatory
      >
        <v-chip
          v-for="cat in store.categories"
          :key="cat"
          :value="cat"
          rounded="lg"
          variant="tonal"
          class="px-6"
        >
          {{ cat }}
        </v-chip>
      </v-chip-group>
    </div>

    <div class="product-grid">
      <v-hover
        v-for="product in filteredProducts"
        :key="product.id"
        v-slot="{ isHovering, props }"
      >
        <v-card
          v-bind="props"
          :elevation="isHovering ? 4 : 1"
          rounded="xl"
          class="transition-swing cursor-pointer"
          @click="store.addToCart(product)"
        >
          <v-img
            :src="product.image"
            height="120"
            cover
            class="align-end text-white"
          >
            <div class="fill-height bg-gradient-overlay px-3 py-2 d-flex flex-column justify-end">
              <div class="text-subtitle-1 font-weight-bold">{{ product.name }}</div>
              <div class="text-caption">${{ product.price.toFixed(2) }}</div>
            </div>
          </v-img>
        </v-card>
      </v-hover>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePosStore } from '@/stores/pos'

const store = usePosStore()
const search = ref('')

const filteredProducts = computed(() => {
  return store.products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.value.toLowerCase())
    const matchesCategory = p.category === store.activeCategory
    return matchesSearch && matchesCategory
  })
})
</script>

<style scoped>
.bg-gradient-overlay {
  background: linear-gradient(0deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0) 100%);
}
.product-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 16px;
  padding: 16px;
  overflow-y: auto;
  max-height: calc(100vh - 120px);
}
</style>
