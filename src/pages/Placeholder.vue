<template>
  <div class="pa-10 text-center">
    <h1>{{ route.name }} Page</h1>
    <p>This is a placeholder for the {{ route.name }} module.</p>
    <v-btn to="/pos" color="primary" class="mt-4">Back to POS</v-btn>
  </div>
</template>
<script setup>
import { useRoute } from 'vue-router'
const route = useRoute()
</script>
