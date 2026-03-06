<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-6">
          <h1 class="text-h4 font-weight-black text-primary">Order History</h1>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            prepend-icon="mdi-export"
            variant="flat"
            rounded="xl"
          >
            Export Report
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <!-- Filters -->
      <v-col cols="12" md="3">
        <v-card rounded="xl" class="pa-4 border" flat>
          <div class="text-subtitle-1 font-weight-bold mb-4">Filters</div>
          
          <v-text-field
            v-model="search"
            prepend-inner-icon="mdi-magnify"
            label="Search Order ID"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            class="mb-4"
            hide-details
          ></v-text-field>

          <v-select
            v-model="filterStatus"
            :items="['All Status', 'Completed', 'Refunded']"
            label="Status"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            class="mb-4"
            hide-details
          ></v-select>

          <v-select
            v-model="filterType"
            :items="['All Types', 'Dine In', 'Takeaway']"
            label="Order Type"
            variant="outlined"
            density="comfortable"
            rounded="lg"
            hide-details
          ></v-select>

          <v-divider class="my-6"></v-divider>

          <div class="text-subtitle-1 font-weight-bold mb-2">Summary</div>
          <div class="d-flex justify-space-between mb-1">
            <span class="text-grey">Total Orders</span>
            <span class="font-weight-bold">{{ filteredOrders.length }}</span>
          </div>
          <div class="d-flex justify-space-between">
            <span class="text-grey">Total Revenue</span>
            <span class="font-weight-bold text-primary">${{ totalRevenue.toFixed(2) }}</span>
          </div>
        </v-card>
      </v-col>

      <!-- History Table -->
      <v-col cols="12" md="9">
        <v-card rounded="xl" class="border" flat>
          <v-data-table
            :headers="headers"
            :items="filteredOrders"
            :search="search"
            class="elevation-0"
            hover
          >
            <template v-slot:item.id="{ item }">
              <span class="font-weight-bold text-primary">#{{ item.id }}</span>
            </template>

            <template v-slot:item.status="{ item }">
              <v-chip
                :color="getStatusColor(item.status)"
                size="small"
                class="font-weight-bold"
                variant="flat"
              >
                {{ item.status }}
              </v-chip>
            </template>

            <template v-slot:item.total="{ item }">
              <span class="font-weight-bold">${{ item.total.toFixed(2) }}</span>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-btn
                icon="mdi-eye-outline"
                variant="text"
                color="primary"
                size="small"
                @click="viewDetails(item)"
              ></v-btn>
              <v-btn
                icon="mdi-printer-outline"
                variant="text"
                color="grey-darken-1"
                size="small"
              ></v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Details Dialog -->
    <v-dialog v-model="detailsDialog" max-width="500">
      <v-card v-if="selectedOrder" rounded="xl" class="pa-6">
        <div class="d-flex justify-space-between align-center mb-6">
          <div class="text-h5 font-weight-bold text-primary">Order Details</div>
          <v-btn icon="mdi-close" variant="text" @click="detailsDialog = false"></v-btn>
        </div>

        <div class="d-flex justify-space-between mb-4 pa-4 bg-grey-lighten-4 rounded-lg">
          <div>
            <div class="text-caption text-grey">Order ID</div>
            <div class="font-weight-bold">#{{ selectedOrder.id }}</div>
          </div>
          <div class="text-right">
            <div class="text-caption text-grey">Date</div>
            <div class="font-weight-bold">{{ selectedOrder.date }}</div>
          </div>
        </div>

        <div class="mb-6">
          <div class="text-subtitle-1 font-weight-bold mb-2">Items</div>
          <v-list density="compact" class="pa-0">
            <v-list-item v-for="(item, idx) in selectedOrder.items" :key="idx" class="px-0">
              <template v-slot:prepend>
                <v-icon size="small" color="primary">mdi-circle-small</v-icon>
              </template>
              <v-list-item-title>{{ item }}</v-list-item-title>
            </v-list-item>
          </v-list>
        </div>

        <v-divider class="mb-4"></v-divider>

        <div class="d-flex justify-space-between text-h6 font-weight-bold text-primary">
          <span>Total</span>
          <span>${{ selectedOrder.total.toFixed(2) }}</span>
        </div>

        <v-btn
          block
          color="primary"
          size="large"
          rounded="xl"
          class="mt-8"
          variant="flat"
        >
          Print Receipt
        </v-btn>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useOrderStore } from '@/stores/orders'

const store = useOrderStore()
const search = ref('')
const filterStatus = ref('All Status')
const filterType = ref('All Types')
const detailsDialog = ref(false)
const selectedOrder = ref(null)

const headers = [
  { title: 'Order ID', key: 'id', align: 'start' },
  { title: 'Date', key: 'date', align: 'start' },
  { title: 'Type', key: 'type', align: 'start' },
  { title: 'Table', key: 'table', align: 'center' },
  { title: 'Total', key: 'total', align: 'end' },
  { title: 'Status', key: 'status', align: 'center' },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

const filteredOrders = computed(() => {
  return store.history.filter(order => {
    const matchesStatus = filterStatus.value === 'All Status' || order.status === filterStatus.value
    const matchesType = filterType.value === 'All Types' || order.type === filterType.value
    return matchesStatus && matchesType
  })
})

const totalRevenue = computed(() => {
  return filteredOrders.value
    .filter(o => o.status === 'Completed')
    .reduce((sum, order) => sum + order.total, 0)
})

const getStatusColor = (status) => {
  switch (status) {
    case 'Completed': return 'success'
    case 'Refunded': return 'error'
    default: return 'grey'
  }
}

const viewDetails = (order) => {
  selectedOrder.value = order
  detailsDialog.value = true
}
</script>

<style scoped>
.v-data-table {
  background: transparent !important;
}
</style>
