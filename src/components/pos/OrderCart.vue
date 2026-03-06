<template>
  <div class="cart-container d-flex flex-column fill-height bg-surface">
    <div class="px-4 py-4 d-flex justify-space-between align-center">
      <h2 class="text-h6 font-weight-bold">Current Order</h2>
      <v-btn
        icon="mdi-delete-outline"
        variant="text"
        color="on-surface-variant"
        @click="store.clearCart"
      ></v-btn>
    </div>

    <v-divider></v-divider>

    <div class="flex-grow-1 overflow-y-auto px-4 py-2">
      <v-alert
        v-if="store.cart.length === 0"
        type="info"
        variant="tonal"
        icon="mdi-cart-outline"
        class="mt-4 rounded-lg"
      >
        Your cart is empty. Start adding some coffee!
      </v-alert>

      <div v-for="item in store.cart" :key="item.id" class="mb-4">
        <div class="d-flex align-center">
          <v-avatar rounded="lg" size="48" class="mr-3">
            <v-img :src="item.image" cover></v-img>
          </v-avatar>
          
          <div class="flex-grow-1">
            <div class="font-weight-bold text-subtitle-2">{{ item.name }}</div>
            <div class="text-caption text-medium-emphasis">${{ item.price.toFixed(2) }}</div>
          </div>

          <div class="d-flex align-center bg-surface-variant rounded-pill px-1">
            <v-btn
              icon="mdi-minus"
              size="x-small"
              variant="text"
              @click="store.updateQuantity(item.id, -1)"
            ></v-btn>
            <span class="px-2 font-weight-bold">{{ item.quantity }}</span>
            <v-btn
              icon="mdi-plus"
              size="x-small"
              variant="text"
              @click="store.updateQuantity(item.id, 1)"
            ></v-btn>
          </div>
          
          <div class="ml-3 font-weight-bold text-subtitle-2 w-16 text-right">
            ${{ (item.price * item.quantity).toFixed(2) }}
          </div>
        </div>
      </div>
    </div>

    <v-divider></v-divider>

    <div class="px-6 py-4 bg-surface">
      <div class="d-flex justify-space-between mb-1">
        <span class="text-medium-emphasis">Subtotal</span>
        <span class="font-weight-medium">${{ store.subtotal.toFixed(2) }}</span>
      </div>
      <div class="d-flex justify-space-between mb-3 text-caption">
        <span class="text-medium-emphasis">Tax (10%)</span>
        <span class="font-weight-medium">${{ store.tax.toFixed(2) }}</span>
      </div>
      <div class="d-flex justify-space-between align-center mb-6">
        <span class="text-h6 font-weight-bold">Total</span>
        <span class="text-h5 font-weight-black text-primary">${{ store.total.toFixed(2) }}</span>
      </div>

      <v-btn
        block
        variant="outlined"
        color="primary"
        rounded="xl"
        class="mb-3"
        @click="showSplit = true"
      >
        Split Bill
      </v-btn>

      <v-btn
        block
        color="primary"
        size="x-large"
        rounded="xl"
        elevation="4"
        class="mb-3"
        @click="$emit('checkout')"
      >
        Complete Order
      </v-btn>

      <BillSplit ref="splitDialog" :total="store.total" :cart="store.cart" v-model="showSplit" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { usePosStore } from '@/stores/pos'
import BillSplit from './BillSplit.vue'

const store = usePosStore()
const showSplit = ref(false)
defineEmits(['checkout'])
</script>

<style scoped>
.cart-container {
  height: calc(100vh - 64px);
}
.w-16 {
  width: 64px;
}
</style>
