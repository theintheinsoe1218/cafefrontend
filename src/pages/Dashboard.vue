<template>
  <div class="pa-6">
    <div class="d-flex align-center mb-8">
      <h1 class="text-h4 font-weight-black text-primary">Sales Dashboard</h1>
      <v-spacer></v-spacer>
      <v-btn color="primary" variant="flat" rounded="lg" prepend-icon="mdi-download">Export Report</v-btn>
    </div>

    <!-- Summary Cards -->
    <v-row class="mb-6">
      <v-col v-for="stat in stats" :key="stat.title" cols="12" sm="6" md="3">
        <v-card rounded="xl" class="pa-4 h-100" elevation="0" border>
          <div class="d-flex align-center mb-2">
            <v-avatar :color="stat.color" size="40" class="mr-3">
              <v-icon color="white">{{ stat.icon }}</v-icon>
            </v-avatar>
            <span class="text-subtitle-2 text-grey-darken-1">{{ stat.title }}</span>
          </div>
          <div class="text-h4 font-weight-black">{{ stat.value }}</div>
          <div class="text-caption text-success mt-1">
            <v-icon size="small">mdi-trending-up</v-icon> {{ stat.trend }} from yesterday
          </div>
        </v-card>
      </v-col>
    </v-row>

    <v-row>
      <!-- Revenue Chart -->
      <v-col cols="12" md="8">
        <v-card rounded="xl" class="pa-6 h-100" elevation="0" border>
          <div class="d-flex align-center mb-2">
            <div class="text-h6 font-weight-bold">Revenue Overview</div>
            <v-spacer></v-spacer>
            <v-btn-toggle v-model="period" mandatory color="primary" variant="tonal" rounded="xl" density="compact">
              <v-btn value="week" size="small">Week</v-btn>
              <v-btn value="month" size="small">Month</v-btn>
            </v-btn-toggle>
          </div>
          <div style="height: 300px; position: relative;">
            <Bar :data="chartData" :options="chartOptions" />
          </div>
        </v-card>
      </v-col>

      <!-- Top Products -->
      <v-col cols="12" md="4">
        <v-card rounded="xl" class="pa-6 h-100" elevation="0" border>
          <div class="text-h6 font-weight-bold mb-6">Top Selling Items</div>
          <v-list>
            <v-list-item
              v-for="(product, i) in topProducts"
              :key="product.name"
              class="px-0 mb-4"
            >
              <template v-slot:prepend>
                <v-avatar rounded="lg" size="48" class="mr-3">
                  <v-img :src="product.image" cover></v-img>
                </v-avatar>
              </template>
              <v-list-item-title class="font-weight-bold">{{ product.name }}</v-list-item-title>
              <v-list-item-subtitle>{{ product.sales }} orders</v-list-item-subtitle>
              <template v-slot:append>
                <div class="text-subtitle-2 font-weight-black text-primary">${{ product.revenue }}</div>
              </template>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { Bar } from 'vue-chartjs'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

const period = ref('week')

const weekData = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  values: [820, 1050, 940, 1200, 1350, 1580, 1240]
}
const monthData = {
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  values: [5800, 7200, 6900, 8100]
}

const chartData = computed(() => {
  const d = period.value === 'week' ? weekData : monthData
  return {
    labels: d.labels,
    datasets: [
      {
        label: 'Revenue ($)',
        data: d.values,
        backgroundColor: 'rgba(78, 52, 46, 0.8)',
        borderRadius: 8,
        borderSkipped: false,
      }
    ]
  }
})

const chartOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (ctx) => `$${ctx.parsed.y.toLocaleString()}`
      }
    }
  },
  scales: {
    x: { grid: { display: false } },
    y: {
      grid: { color: 'rgba(0,0,0,0.04)' },
      ticks: {
        callback: (v) => `$${v}`
      }
    }
  }
}

const stats = [
  { title: "Today's Sales", value: "$1,240.50", icon: "mdi-currency-usd", color: "success", trend: "12%" },
  { title: "Total Orders", value: "48", icon: "mdi-receipt", color: "blue", trend: "5%" },
  { title: "Active Tables", value: "6/12", icon: "mdi-table-chair", color: "orange", trend: "20%" },
  { title: "Average Bill", value: "$25.80", icon: "mdi-chart-pie", color: "purple", trend: "3%" },
]

const topProducts = [
  { name: "Vanilla Latte", sales: 124, revenue: "558.00", image: "https://images.unsplash.com/photo-1541167760496-162955ed8a9f?w=400" },
  { name: "Cappuccino", sales: 98, revenue: "416.50", image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400" },
  { name: "Matcha Latte", sales: 85, revenue: "446.25", image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=400" },
  { name: "Espresso", sales: 76, revenue: "266.00", image: "https://images.unsplash.com/photo-1510707577719-eaef21342674?w=400" },
]
</script>
