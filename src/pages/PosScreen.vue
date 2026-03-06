<template>
  <div class="pos-layout fill-height overflow-hidden">
    <v-row no-gutters class="fill-height">
      <!-- Left side: Navigation and Product Selection -->
      <v-col cols="12" md="8" lg="9" class="d-flex flex-column bg-surface-variant">
        <v-toolbar flat color="surface" class="px-4" elevation="1">
          <v-btn icon="mdi-menu" class="hidden-md-and-up mr-2"></v-btn>
          <v-toolbar-title class="font-weight-black text-primary">CAFÉ POS</v-toolbar-title>
          
          <v-spacer></v-spacer>
          
          <div class="order-type-toggle d-none d-sm-flex align-center pa-1 rounded-pill mr-4">
            <v-btn
              :variant="store.orderType === 'Dine In' ? 'elevated' : 'text'"
              :color="store.orderType === 'Dine In' ? 'primary' : ''"
              rounded="pill"
              size="small"
              class="px-6"
              @click="store.setOrderType('Dine In')"
            >
              Dine In
            </v-btn>
            <v-btn
              :variant="store.orderType === 'Takeaway' ? 'elevated' : 'text'"
              :color="store.orderType === 'Takeaway' ? 'primary' : ''"
              rounded="pill"
              size="small"
              class="px-6"
              @click="store.setOrderType('Takeaway')"
            >
              Takeaway
            </v-btn>
          </div>

          <v-btn icon="mdi-account-circle" class="mr-2"></v-btn>
          <v-btn icon="mdi-cog" to="/settings"></v-btn>
        </v-toolbar>

        <div class="flex-grow-1 overflow-y-auto bg-surface">
          <ProductGrid />
        </div>
        
        <!-- Bottom AI Suggestions -->
        <div class="pa-4 border-t bg-surface">
          <AiSuggestions @add="store.addToCart" />
        </div>
      </v-col>

      <!-- Right side: Cart and Summary -->
      <v-col cols="12" md="4" lg="3" class="cart-panel elevation-10">
        <OrderCart @checkout="showCheckout = true" />
      </v-col>
    </v-row>

    <!-- Simple Checkout Overlay (Mock) -->
    <v-dialog v-model="showCheckout" max-width="500">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="text-h5 font-weight-bold text-center">Checkout</v-card-title>
        <v-card-text>
          <div class="text-center mb-6">
            <div class="text-h3 font-weight-black text-primary mb-2">${{ store.total.toFixed(2) }}</div>
            <div class="text-grey">Select payment method</div>
          </div>
          
          <v-row>
            <v-col cols="4">
              <v-btn block height="100" variant="outlined" rounded="xl" class="flex-column" color="primary">
                <v-icon size="32">mdi-cash</v-icon>
                <div class="mt-2">Cash</div>
              </v-btn>
            </v-col>
            <v-col cols="4">
              <v-btn block height="100" variant="flat" rounded="xl" class="flex-column" color="primary">
                <v-icon size="32">mdi-credit-card</v-icon>
                <div class="mt-2">Card</div>
              </v-btn>
            </v-col>
            <v-col cols="4">
              <v-btn block height="100" variant="outlined" rounded="xl" class="flex-column" color="primary">
                <v-icon size="32">mdi-cellphone</v-icon>
                <div class="mt-2">Mobile</div>
              </v-btn>
            </v-col>
          </v-row>
        </v-card-text>
        <v-divider class="my-6"></v-divider>
        <v-btn block color="primary" size="large" rounded="xl" @click="completeOrder">Print Receipt & Close</v-btn>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import ProductGrid from '@/components/pos/ProductGrid.vue'
import OrderCart from '@/components/pos/OrderCart.vue'
import AiSuggestions from '@/components/pos/AiSuggestions.vue'
import { usePosStore } from '@/stores/pos'

const store = usePosStore()
const showCheckout = ref(false)

const completeOrder = () => {
  store.clearCart()
  showCheckout.value = false
  // Logic to save order would go here
}
</script>

<style scoped>
.pos-layout {
  height: 100vh;
}
.cart-panel {
  height: 100vh;
  z-index: 10;
}
.order-type-toggle {
  background-color: #f0f0f0;
  border: 1px solid rgba(0,0,0,0.04);
}
:deep(.v-theme--dark) .order-type-toggle {
  background-color: rgba(255, 255, 255, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.1);
}
</style>
