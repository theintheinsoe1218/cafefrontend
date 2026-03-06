<template>
  <v-dialog v-model="visible" max-width="600">
    <v-card rounded="xl" class="pa-6">
      <v-card-title class="text-h5 font-weight-bold d-flex align-center">
        <v-icon color="primary" class="mr-2">mdi-call-split</v-icon>
        Split Bill
      </v-card-title>
      
      <v-card-text>
        <v-tabs v-model="splitType" color="primary" grow class="mb-6">
          <v-tab value="equal">Equal Split</v-tab>
          <v-tab value="item">Split by Item</v-tab>
        </v-tabs>

        <div v-if="splitType === 'equal'">
          <div class="text-center py-6">
            <div class="text-h6 text-grey mb-2">Number of Persons</div>
            <div class="d-flex align-center justify-center">
              <v-btn icon="mdi-minus" @click="persons > 2 && persons--" variant="tonal"></v-btn>
              <span class="text-h3 font-weight-black mx-6">{{ persons }}</span>
              <v-btn icon="mdi-plus" @click="persons++" variant="tonal"></v-btn>
            </div>
            <v-divider class="my-6"></v-divider>
            <div class="text-h4 font-weight-bold text-primary">${{ (total / persons).toFixed(2) }} <span class="text-subtitle-1 text-grey">/ person</span></div>
          </div>
        </div>

        <div v-else-if="splitType === 'item'" class="overflow-y-auto" style="max-height: 400px;">
          <v-list>
            <v-list-item v-for="item in cart" :key="item.id" class="px-0">
              <template v-slot:prepend>
                <v-checkbox hide-details></v-checkbox>
              </template>
              <v-list-item-title class="font-weight-bold">{{ item.name }}</v-list-item-title>
              <v-list-item-subtitle>{{ item.quantity }}x ${{ item.price.toFixed(2) }}</v-list-item-subtitle>
              <template v-slot:append>
                <div class="font-weight-black">${{ (item.price * item.quantity).toFixed(2) }}</div>
              </template>
            </v-list-item>
          </v-list>
        </div>
      </v-card-text>

      <v-card-actions class="pa-0 mt-4">
        <v-btn block color="primary" size="large" rounded="xl" flat @click="visible = false">Confirm Split</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'

const props = defineProps(['total', 'cart'])
const visible = ref(false)
const splitType = ref('equal')
const persons = ref(2)

defineExpose({ show: () => visible.value = true })
</script>
