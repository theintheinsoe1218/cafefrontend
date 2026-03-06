<template>
  <div class="qr-order-page bg-white fill-height">
    <!-- Simple Header -->
    <div class="pa-4 d-flex align-center border-b">
      <v-icon color="primary" size="large" class="mr-2">mdi-coffee</v-icon>
      <span class="text-h6 font-weight-black">Café Order</span>
      <v-spacer></v-spacer>
      <v-chip color="primary" variant="flat" size="small">{{ tableName }}</v-chip>
    </div>

    <!-- Menu Categories -->
    <v-tabs v-model="activeTab" bg-color="white" color="primary" grow>
      <v-tab v-for="cat in store.categories" :key="cat" :value="cat">{{ cat }}</v-tab>
    </v-tabs>

    <!-- Mobile Product List -->
    <div class="pa-4 overflow-y-auto" style="height: calc(100vh - 180px);">
      <div v-for="product in filteredProducts" :key="product.id" class="mb-4">
        <v-card variant="flat" border rounded="xl" @click="addToCart(product)">
          <div class="d-flex pa-3">
            <v-img :src="product.image" width="80" height="80" cover rounded="lg" class="mr-4"></v-img>
            <div class="flex-grow-1">
              <div class="text-subtitle-1 font-weight-bold">{{ product.name }}</div>
              <div class="text-caption text-grey mb-2">Deliciously brewed and served fresh.</div>
              <div class="d-flex justify-space-between align-center">
                <span class="primary--text font-weight-bold">${{ product.price.toFixed(2) }}</span>
                <v-btn icon="mdi-plus" size="small" color="primary" variant="flat"></v-btn>
              </div>
            </div>
          </div>
        </v-card>
      </div>
    </div>

    <!-- Floating Cart Button -->
    <v-footer app class="bg-white pa-4 border-t" style="height: 80px;">
      <v-btn
        block
        color="primary"
        size="large"
        rounded="pill"
        elevation="2"
        height="56"
        :disabled="cart.length === 0"
        @click="showCart = true"
      >
        <v-icon left class="mr-2">mdi-cart</v-icon>
        View Cart ({{ cartCount }} items)
        <v-spacer></v-spacer>
        ${{ cartTotal.toFixed(2) }}
      </v-btn>
    </v-footer>

    <!-- Cart Bottom Sheet -->
    <v-bottom-sheet v-model="showCart">
      <v-card rounded="t-xl" class="pa-6">
        <div class="text-h6 font-weight-bold mb-4">Your Order</div>
        <div v-for="item in cart" :key="item.id" class="d-flex align-center mb-4">
          <div class="flex-grow-1">
            <div class="font-weight-bold">{{ item.name }}</div>
            <div class="text-caption">${{ item.price.toFixed(2) }}</div>
          </div>
          <div class="d-flex align-center">
            <v-btn icon="mdi-minus" size="x-small" variant="tonal" @click="updateQty(item.id, -1)"></v-btn>
            <span class="mx-3">{{ item.quantity }}</span>
            <v-btn icon="mdi-plus" size="x-small" variant="tonal" @click="updateQty(item.id, 1)"></v-btn>
          </div>
        </div>
        <v-divider class="my-4"></v-divider>
        <v-btn block color="primary" size="large" rounded="pill" @click="placeOrder">Place Order</v-btn>
      </v-card>
    </v-bottom-sheet>

    <!-- Order Success -->
    <v-dialog v-model="orderPlaced" persistent max-width="400">
      <v-card rounded="xl" class="pa-10 text-center">
        <v-icon color="success" size="80" class="mb-4">mdi-check-circle</v-icon>
        <div class="text-h5 font-weight-bold mb-2">Order Placed!</div>
        <p class="text-grey mb-6">Your order is being prepared by the kitchen. Relax and enjoy!</p>
        <v-btn block color="primary" rounded="pill" @click="orderPlaced = false; cart = []">Got it</v-btn>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { usePosStore } from '@/stores/pos'

const route = useRoute()
const store = usePosStore()

// Support both ?table=X and legacy ?tableId=X
const tableId = ref(route.query.table || route.query.tableId || 'Unknown')
const tableName = ref(route.query.name ? decodeURIComponent(route.query.name) : `Table ${tableId.value}`)

const activeTab = ref(store.categories[0] || 'Coffee')
const showCart = ref(false)
const cart = ref([])
const orderPlaced = ref(false)

const filteredProducts = computed(() => {
  return store.products.filter(p => p.category === activeTab.value)
})

const cartCount = computed(() => cart.value.reduce((sum, i) => sum + i.quantity, 0))
const cartTotal = computed(() => cart.value.reduce((sum, i) => sum + (i.price * i.quantity), 0))

const addToCart = (product) => {
  const existing = cart.value.find(i => i.id === product.id)
  if (existing) {
    existing.quantity++
  } else {
    cart.value.push({ ...product, quantity: 1 })
  }
}

const updateQty = (id, delta) => {
  const item = cart.value.find(i => i.id === id)
  if (item) {
    item.quantity += delta
    if (item.quantity <= 0) {
      cart.value = cart.value.filter(i => i.id !== id)
    }
  }
}

const placeOrder = () => {
  showCart.value = false
  orderPlaced.value = true
  // Mock sending order to kitchen store
}
</script>

<style scoped>
.qr-order-page {
  max-width: 600px;
  margin: 0 auto;
}
</style>
