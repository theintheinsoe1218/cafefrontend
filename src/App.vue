<template>
  <v-app>
    <!-- Navigation Drawer for Desktop -->
    <v-navigation-drawer
      v-if="!isMobileOrder"
      v-model="drawer"
      rail
      permanent
      expand-on-hover
      color="primary"
      theme="dark"
    >
      <v-list density="compact" nav>
        <v-list-item prepend-icon="mdi-view-dashboard" title="Dashboard" to="/dashboard"></v-list-item>
        <v-list-item prepend-icon="mdi-silverware" title="POS" to="/pos"></v-list-item>
        <v-list-item prepend-icon="mdi-table-chair" title="Tables" to="/tables"></v-list-item>
        <v-list-item prepend-icon="mdi-countertop" title="Kitchen" to="/kitchen"></v-list-item>
        <v-list-item prepend-icon="mdi-history" title="History" to="/history"></v-list-item>
        <v-list-item prepend-icon="mdi-chart-box-outline" title="Reports" to="/reports"></v-list-item>
        <v-list-item prepend-icon="mdi-cog" title="Settings" to="/settings"></v-list-item>
      </v-list>

      <template v-slot:append>
        <div class="pa-2">
          <!-- Dark / Light Mode Toggle -->
          <v-list-item
            :prepend-icon="isDark ? 'mdi-weather-sunny' : 'mdi-weather-night'"
            :title="isDark ? 'Light Mode' : 'Dark Mode'"
            @click="toggleTheme"
            style="cursor: pointer;"
          ></v-list-item>
          <v-list-item prepend-icon="mdi-logout" title="Logout" to="/login"></v-list-item>
        </div>
      </template>
    </v-navigation-drawer>

    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useTheme } from 'vuetify'

const route = useRoute()
const drawer = ref(true)
const theme = useTheme()

// Restore saved preference
const saved = localStorage.getItem('cafe-theme')
if (saved) theme.global.name.value = saved

const isDark = computed(() => theme.global.name.value === 'dark')

const toggleTheme = () => {
  theme.global.name.value = isDark.value ? 'light' : 'dark'
  localStorage.setItem('cafe-theme', theme.global.name.value)
}

// Don't show sidebar for QR ordering (mobile customer view)
const isMobileOrder = computed(() => route.path === '/order')
</script>
