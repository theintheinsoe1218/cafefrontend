<template>
  <div class="pa-6">
    <div class="d-flex align-center mb-8">
      <h1 class="text-h4 font-weight-black text-primary">Table Management</h1>
      <v-spacer></v-spacer>
      <v-btn-toggle v-model="filterStatus" mandatory color="primary" variant="tonal" rounded="xl">
        <v-btn value="All">All</v-btn>
        <v-btn value="Available">Available</v-btn>
        <v-btn value="Occupied">Occupied</v-btn>
        <v-btn value="Reserved">Reserved</v-btn>
      </v-btn-toggle>
    </div>

    <v-row>
      <v-col
        v-for="table in filteredTables"
        :key="table.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <v-card
          :color="getStatusColor(table.status)"
          variant="tonal"
          rounded="xl"
          class="pa-4 cursor-pointer table-card"
          @click="selectTable(table)"
        >
          <div class="d-flex justify-space-between align-center mb-4">
            <div class="text-h6 font-weight-bold">{{ table.name }}</div>
            <v-chip :color="getStatusColor(table.status)" size="small" class="font-weight-bold">
              {{ table.status }}
            </v-chip>
          </div>

          <div class="table-content mb-4">
            <template v-if="table.status === 'Occupied'">
              <div v-for="(order, i) in table.orders" :key="i" class="text-caption d-flex align-center">
                <v-icon size="x-small" class="mr-1">mdi-circle-small</v-icon>
                {{ order.quantity }}x {{ order.item }}
              </div>
            </template>
            <template v-else-if="table.status === 'Reserved'">
              <div class="text-caption d-flex align-center">
                <v-icon size="x-small" class="mr-1">mdi-clock-outline</v-icon>
                Booked for 7:00 PM
              </div>
            </template>
            <template v-else>
              <div class="text-caption text-grey d-flex align-center">
                <v-icon size="x-small" class="mr-1">mdi-check-circle-outline</v-icon>
                Ready for customers
              </div>
            </template>
          </div>

          <v-divider class="mb-4" opacity="0.15"></v-divider>

          <v-btn
            block
            :color="getStatusColor(table.status)"
            variant="flat"
            rounded="lg"
          >
            {{ table.status === 'Occupied' ? 'View Order' : 'Open Table' }}
          </v-btn>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useTableStore } from '@/stores/tables'
import { usePosStore } from '@/stores/pos'

const store = useTableStore()
const posStore = usePosStore()
const router = useRouter()
const filterStatus = ref('All')

const filteredTables = computed(() => {
  if (filterStatus.value === 'All') return store.tables
  return store.tables.filter(t => t.status === filterStatus.value)
})

const getStatusColor = (status) => {
  switch (status) {
    case 'Available': return 'success'
    case 'Occupied': return 'error'
    case 'Reserved': return 'warning'
    default: return 'grey'
  }
}

const selectTable = (table) => {
  posStore.setTable(table.id)
  posStore.setOrderType('Dine In')
  router.push('/pos')
}
</script>

<style scoped>
.table-card {
  transition: transform 0.2s;
  border: 2px solid transparent !important;
}
.table-card:hover {
  transform: translateY(-5px);
  border-color: currentColor !important;
}
.table-content {
  min-height: 60px;
}
</style>
