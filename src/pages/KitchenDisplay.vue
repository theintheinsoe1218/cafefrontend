<template>
  <div class="pa-6 fill-height bg-grey-darken-4 text-white">
    <div class="d-flex align-center mb-8">
      <h1 class="text-h4 font-weight-black">Kitchen Display System</h1>
      <v-spacer></v-spacer>
      <v-chip color="success" variant="flat">Server Online</v-chip>
    </div>

    <v-row>
      <v-col
        v-for="order in store.kitchenOrders"
        :key="order.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card
          :color="getStatusBg(order.status)"
          theme="dark"
          rounded="xl"
          class="pa-4 order-card h-100"
        >
          <div class="d-flex justify-space-between align-center mb-4">
            <div>
              <div class="text-h6 font-weight-bold">#{{ order.id }}</div>
              <div class="text-subtitle-2 opacity-70">Table {{ order.table }}</div>
            </div>
            <div class="text-right">
              <div class="text-caption font-weight-black">{{ order.time }}</div>
              <v-chip size="x-small" :color="getStatusColor(order.status)" class="font-weight-bold">
                {{ order.status }}
              </v-chip>
            </div>
          </div>

          <v-divider class="mb-4 opacity-10"></v-divider>

          <div class="items-list mb-6">
            <div v-for="(item, i) in order.items" :key="i" class="text-h6 mb-1">
              • {{ item }}
            </div>
          </div>

          <v-spacer></v-spacer>

          <div class="d-flex gap-2">
            <v-btn
              v-if="order.status === 'Pending'"
              block
              color="blue-lighten-1"
              variant="flat"
              rounded="lg"
              @click="store.updateStatus(order.id, 'Preparing')"
            >
              Start Cooking
            </v-btn>
            <v-btn
              v-if="order.status === 'Preparing'"
              block
              color="success"
              variant="flat"
              rounded="lg"
              @click="store.updateStatus(order.id, 'Ready')"
            >
              Mark Ready
            </v-btn>
            <v-btn
              v-if="order.status === 'Ready'"
              block
              color="grey-lighten-1"
              variant="flat"
              rounded="lg"
              @click="store.updateStatus(order.id, 'Served')"
            >
              Served
            </v-btn>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { useOrderStore } from '@/stores/orders'
const store = useOrderStore()

const getStatusBg = (status) => {
  switch (status) {
    case 'Pending': return '#333333'
    case 'Preparing': return '#1A237E'
    case 'Ready': return '#1B5E20'
    default: return '#212121'
  }
}

const getStatusColor = (status) => {
  switch (status) {
    case 'Pending': return 'amber'
    case 'Preparing': return 'blue'
    case 'Ready': return 'success'
    default: return 'grey'
  }
}
</script>

<style scoped>
.order-card {
  border: 1px solid rgba(255,255,255,0.1);
}
.gap-2 {
  gap: 12px;
}
</style>
