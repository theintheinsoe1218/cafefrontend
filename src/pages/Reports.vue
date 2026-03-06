<template>
  <div class="pa-6">
    <!-- Header -->
    <div class="d-flex align-center mb-6">
      <h1 class="text-h4 font-weight-black text-primary">Reports</h1>
      <v-spacer></v-spacer>
    </div>

    <!-- Tabs -->
    <v-tabs v-model="tab" color="primary" class="mb-6">
      <v-tab value="orders">Order Report</v-tab>
      <v-tab value="products">Product Report</v-tab>
      <v-tab value="categories">Category Report</v-tab>
      <v-tab value="tables">Table Report</v-tab>
    </v-tabs>

    <v-tabs-window v-model="tab">

      <!-- ====== ORDER REPORT ====== -->
      <v-tabs-window-item value="orders">
        <!-- Filters -->
        <v-card rounded="xl" elevation="0" border class="pa-4 mb-4">
          <v-row align="center">
            <v-col cols="12" sm="4" md="3">
              <v-select v-model="orderFilter.status" :items="['All', 'Completed', 'Refunded']"
                label="Status" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col cols="12" sm="4" md="3">
              <v-select v-model="orderFilter.type" :items="['All', 'Dine In', 'Takeaway']"
                label="Order Type" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col cols="12" sm="4" md="3">
              <v-select v-model="orderFilter.table" :items="orderTableOptions"
                label="Table" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col cols="12" md="3">
              <div class="d-flex gap-2">
                <div class="text-body-2 text-grey">Total:</div>
                <div class="font-weight-bold text-primary">${{ filteredOrders.reduce((s,o) => s + (o.status === 'Completed' ? o.total : 0), 0).toFixed(2) }}</div>
                <div class="text-body-2 text-grey ml-auto">{{ filteredOrders.length }} orders</div>
              </div>
            </v-col>
          </v-row>
        </v-card>

        <!-- Order Table -->
        <v-card rounded="xl" elevation="0" border>
          <v-data-table :headers="orderHeaders" :items="filteredOrders" hover>
            <template v-slot:item.status="{ item }">
              <v-chip :color="item.status === 'Completed' ? 'success' : 'error'" size="small" variant="flat" class="font-weight-bold">
                {{ item.status }}
              </v-chip>
            </template>
            <template v-slot:item.total="{ item }">
              <span class="font-weight-bold">${{ item.total.toFixed(2) }}</span>
            </template>
            <template v-slot:item.items="{ item }">
              <span class="text-caption text-grey">{{ item.items.join(', ') }}</span>
            </template>
          </v-data-table>
        </v-card>
      </v-tabs-window-item>

      <!-- ====== PRODUCT REPORT ====== -->
      <v-tabs-window-item value="products">
        <!-- Filters -->
        <v-card rounded="xl" elevation="0" border class="pa-4 mb-4">
          <v-row align="center">
            <v-col cols="12" sm="5" md="4">
              <v-select v-model="productFilter.category" :items="['All Categories', ...posStore.categories]"
                label="Category" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col cols="12" sm="7" md="5">
              <v-text-field v-model="productFilter.search" placeholder="Search product name..."
                prepend-inner-icon="mdi-magnify" variant="outlined" density="comfortable" rounded="lg" hide-details clearable></v-text-field>
            </v-col>
            <v-col cols="12" md="3" class="text-right">
              <span class="text-body-2 text-grey">{{ filteredProducts.length }} products</span>
            </v-col>
          </v-row>
        </v-card>

        <!-- Product Table -->
        <v-card rounded="xl" elevation="0" border>
          <v-data-table :headers="productHeaders" :items="filteredProducts" hover>
            <template v-slot:item.image="{ item }">
              <v-avatar size="40" rounded="lg">
                <v-img :src="item.image" cover></v-img>
              </v-avatar>
            </template>
            <template v-slot:item.price="{ item }">
              <span class="font-weight-bold text-primary">${{ item.price.toFixed(2) }}</span>
            </template>
            <template v-slot:item.category="{ item }">
              <v-chip size="small" variant="flat" color="secondary">{{ item.category }}</v-chip>
            </template>
            <template v-slot:item.revenue="{ item }">
              <span class="font-weight-bold">${{ (item.price * mockSales(item.id)).toFixed(2) }}</span>
            </template>
            <template v-slot:item.sales="{ item }">
              {{ mockSales(item.id) }} orders
            </template>
          </v-data-table>
        </v-card>
      </v-tabs-window-item>

      <!-- ====== CATEGORY REPORT ====== -->
      <v-tabs-window-item value="categories">
        <!-- Filters -->
        <v-card rounded="xl" elevation="0" border class="pa-4 mb-4">
          <v-row align="center">
            <v-col cols="12" sm="6" md="4">
              <v-select v-model="categoryFilter.selected"
                :items="['All Categories', ...posStore.categories]"
                label="Filter Category" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col class="d-flex align-center gap-4">
              <div class="text-body-2 text-grey">Showing {{ filteredCategoryStats.length }} categories</div>
            </v-col>
          </v-row>
        </v-card>

        <!-- Category stats + chart -->
        <v-row>
          <v-col cols="12" md="5">
            <v-card rounded="xl" elevation="0" border class="pa-6">
              <div class="text-h6 font-weight-bold mb-4">Revenue Share</div>
              <div style="height: 260px; position: relative;">
                <Doughnut :data="categoryChartData" :options="doughnutOptions" />
              </div>
            </v-card>
          </v-col>
          <v-col cols="12" md="7">
            <v-card rounded="xl" elevation="0" border class="pa-4">
              <v-table>
                <thead>
                  <tr>
                    <th>Category</th>
                    <th class="text-right">Products</th>
                    <th class="text-right">Est. Revenue</th>
                    <th class="text-right">Share</th>
                  </tr>
                </thead>
                <tbody>
                  <tr v-for="(cat, i) in filteredCategoryStats" :key="cat.name">
                    <td>
                      <div class="d-flex align-center">
                        <div class="rounded-circle mr-2" :style="`width:10px;height:10px;background:${COLORS[i % COLORS.length]}`"></div>
                        <span class="font-weight-bold">{{ cat.name }}</span>
                      </div>
                    </td>
                    <td class="text-right">{{ cat.productCount }}</td>
                    <td class="text-right font-weight-bold">${{ cat.revenue.toFixed(2) }}</td>
                    <td class="text-right">
                      <v-chip size="x-small" :color="COLORS[i % COLORS.length]" variant="flat" class="text-white font-weight-bold">
                        {{ cat.share }}%
                      </v-chip>
                    </td>
                  </tr>
                </tbody>
              </v-table>
            </v-card>
          </v-col>
        </v-row>
      </v-tabs-window-item>

      <!-- ====== TABLE REPORT ====== -->
      <v-tabs-window-item value="tables">
        <!-- Filters -->
        <v-card rounded="xl" elevation="0" border class="pa-4 mb-4">
          <v-row align="center">
            <v-col cols="12" sm="5" md="4">
              <v-select v-model="tableFilter.selected"
                :items="['All Tables', ...tableStore.tables.map(t => t.name)]"
                label="Filter Table" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col cols="12" sm="4" md="3">
              <v-select v-model="tableFilter.status"
                :items="['All Status', 'Available', 'Occupied', 'Reserved']"
                label="Table Status" variant="outlined" density="comfortable" rounded="lg" hide-details></v-select>
            </v-col>
            <v-col class="d-flex align-center">
              <div class="text-body-2 text-grey">{{ filteredTableStats.length }} tables</div>
            </v-col>
          </v-row>
        </v-card>

        <!-- Table chart + list -->
        <v-row>
          <v-col cols="12" md="8">
            <v-card rounded="xl" elevation="0" border class="pa-6">
              <div class="text-h6 font-weight-bold mb-4">Revenue per Table</div>
              <div style="height: 280px; position: relative;">
                <Bar :data="tableChartData" :options="barOptions" />
              </div>
            </v-card>
          </v-col>
          <v-col cols="12" md="4">
            <v-card rounded="xl" elevation="0" border class="pa-4">
              <div class="text-subtitle-1 font-weight-bold mb-3 px-2">Table Summary</div>
              <v-list class="pa-0" density="compact">
                <v-list-item v-for="t in filteredTableStats" :key="t.name" class="px-2 mb-1">
                  <template v-slot:prepend>
                    <v-avatar size="30" color="primary" variant="tonal" class="mr-2">
                      <v-icon size="14">mdi-table-chair</v-icon>
                    </v-avatar>
                  </template>
                  <v-list-item-title class="text-body-2 font-weight-bold">{{ t.name }}</v-list-item-title>
                  <v-list-item-subtitle class="text-caption">{{ t.status }}</v-list-item-subtitle>
                  <template v-slot:append>
                    <v-chip size="x-small" color="primary" variant="flat">{{ t.orderCount }} orders</v-chip>
                  </template>
                </v-list-item>
              </v-list>
            </v-card>
          </v-col>
        </v-row>
      </v-tabs-window-item>

    </v-tabs-window>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Bar, Doughnut } from 'vue-chartjs'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip, Legend
} from 'chart.js'

import { usePosStore } from '@/stores/pos'
import { useOrderStore } from '@/stores/orders'
import { useTableStore } from '@/stores/tables'

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend)

const posStore = usePosStore()
const orderStore = useOrderStore()
const tableStore = useTableStore()

const tab = ref('orders')
const COLORS = ['#4E342E', '#795548', '#8D6E63', '#BCAAA4', '#6D4C41', '#A1887F']

// ===================== ORDER REPORT =====================
const orderFilter = ref({ status: 'All', type: 'All', table: 'All' })

const orderTableOptions = computed(() => {
  const tables = [...new Set(orderStore.history.map(o => o.table))]
  return ['All', ...tables]
})

const filteredOrders = computed(() =>
  orderStore.history.filter(o => {
    const matchStatus = orderFilter.value.status === 'All' || o.status === orderFilter.value.status
    const matchType = orderFilter.value.type === 'All' || o.type === orderFilter.value.type
    const matchTable = orderFilter.value.table === 'All' || o.table === orderFilter.value.table
    return matchStatus && matchType && matchTable
  })
)

const orderHeaders = [
  { title: 'Order ID', key: 'id' },
  { title: 'Date', key: 'date' },
  { title: 'Type', key: 'type' },
  { title: 'Table', key: 'table', align: 'center' },
  { title: 'Items', key: 'items' },
  { title: 'Status', key: 'status', align: 'center' },
  { title: 'Total', key: 'total', align: 'end' },
]

// ===================== PRODUCT REPORT =====================
const productFilter = ref({ category: 'All Categories', search: '' })

const filteredProducts = computed(() =>
  posStore.products.filter(p => {
    const matchCat = productFilter.value.category === 'All Categories' || p.category === productFilter.value.category
    const matchSearch = !productFilter.value.search || p.name.toLowerCase().includes(productFilter.value.search.toLowerCase())
    return matchCat && matchSearch
  })
)

const productHeaders = [
  { title: '', key: 'image', sortable: false },
  { title: 'Product', key: 'name' },
  { title: 'Category', key: 'category' },
  { title: 'Price', key: 'price', align: 'end' },
  { title: 'Est. Sales', key: 'sales', align: 'end' },
  { title: 'Est. Revenue', key: 'revenue', align: 'end' },
]

// Simulated sales count based on product id (stable mock)
const mockSales = (id) => [124, 98, 85, 76, 64, 55, 42, 38, 30][id % 9] || 20

// ===================== CATEGORY REPORT =====================
const categoryFilter = ref({ selected: 'All Categories' })

const allCategoryStats = computed(() =>
  posStore.categories.map((cat, i) => {
    const products = posStore.products.filter(p => p.category === cat)
    const revenue = products.reduce((sum, p) => sum + p.price * mockSales(p.id), 0)
    return { name: cat, productCount: products.length, revenue }
  })
)

const totalCategoryRevenue = computed(() =>
  allCategoryStats.value.reduce((s, c) => s + c.revenue, 0)
)

const filteredCategoryStats = computed(() => {
  const list = categoryFilter.value.selected === 'All Categories'
    ? allCategoryStats.value
    : allCategoryStats.value.filter(c => c.name === categoryFilter.value.selected)
  const total = list.reduce((s, c) => s + c.revenue, 0) || 1
  return list.map(c => ({ ...c, share: Math.round((c.revenue / total) * 100) }))
})

const categoryChartData = computed(() => ({
  labels: filteredCategoryStats.value.map(c => c.name),
  datasets: [{
    data: filteredCategoryStats.value.map(c => c.revenue.toFixed(2)),
    backgroundColor: COLORS,
    borderWidth: 0,
  }]
}))

// ===================== TABLE REPORT =====================
const tableFilter = ref({ selected: 'All Tables', status: 'All Status' })

const filteredTableStats = computed(() =>
  tableStore.tables.filter(t => {
    const matchName = tableFilter.value.selected === 'All Tables' || t.name === tableFilter.value.selected
    const matchStatus = tableFilter.value.status === 'All Status' || t.status === tableFilter.value.status
    return matchName && matchStatus
  }).map(t => ({
    ...t,
    orderCount: orderStore.history.filter(o => o.table === String(t.id)).length
  }))
)

const tableChartData = computed(() => ({
  labels: filteredTableStats.value.map(t => t.name),
  datasets: [{
    label: 'Orders',
    data: filteredTableStats.value.map(t => t.orderCount),
    backgroundColor: COLORS,
    borderRadius: 8,
    borderSkipped: false,
  }]
}))

// ===================== CHART OPTIONS =====================
const barOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: { legend: { display: false } },
  scales: {
    x: { grid: { display: false } },
    y: { grid: { color: 'rgba(0,0,0,0.04)' }, ticks: { stepSize: 1 } }
  }
}

const doughnutOptions = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '60%',
  plugins: { legend: { display: false } }
}
</script>
