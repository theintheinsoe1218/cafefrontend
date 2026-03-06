<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-6">
          <v-btn icon="mdi-arrow-left" variant="text" to="/settings" class="mr-2"></v-btn>
          <h1 class="text-h4 font-weight-black text-primary">Staff Management</h1>
          <v-spacer></v-spacer>
          <v-btn color="primary" prepend-icon="mdi-plus" variant="flat" rounded="xl" @click="openAddDialog">
            Add Staff
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card rounded="xl" class="border" flat>
          <v-data-table :headers="headers" :items="store.staff" class="elevation-0" hover>
            <template v-slot:item.name="{ item }">
              <div class="d-flex align-center">
                <v-avatar size="36" color="primary" class="mr-3">
                  <span class="text-caption font-weight-bold text-white">{{ initials(item.name) }}</span>
                </v-avatar>
                <span class="font-weight-bold">{{ item.name }}</span>
              </div>
            </template>
            <template v-slot:item.status="{ item }">
              <v-chip
                :color="item.status === 'Active' ? 'success' : 'grey'"
                size="small"
                variant="flat"
                class="font-weight-bold"
              >
                {{ item.status }}
              </v-chip>
            </template>
            <template v-slot:item.actions="{ item }">
              <v-btn icon="mdi-pencil-outline" variant="text" color="primary" size="small" @click="openEditDialog(item)"></v-btn>
              <v-btn icon="mdi-delete-outline" variant="text" color="error" size="small" @click="confirmDelete(item)"></v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Add/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="460">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">
          {{ isEditing ? 'Edit Staff' : 'Add Staff' }}
        </v-card-title>
        <v-card-text class="px-0 pb-0">
          <v-text-field
            v-model="form.name"
            label="Full Name"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-select
            v-model="form.role"
            :items="store.roles"
            label="Role"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-select>
          <v-text-field
            v-model="form.phone"
            label="Phone Number"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-select
            v-model="form.status"
            :items="['Active', 'Inactive']"
            label="Status"
            variant="outlined"
            rounded="lg"
          ></v-select>
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" variant="flat" rounded="xl" :disabled="!form.name || !form.role" @click="save">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">Confirm Delete</v-card-title>
        <v-card-text class="px-0">
          Are you sure you want to remove "<strong>{{ selectedItem?.name }}</strong>" from staff?
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="flat" rounded="xl" @click="deleteItem">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useStaffStore } from '@/stores/staff'

const store = useStaffStore()
const dialog = ref(false)
const deleteDialog = ref(false)
const isEditing = ref(false)
const selectedItem = ref(null)

const form = ref({ name: '', role: '', phone: '', status: 'Active' })

const headers = [
  { title: 'Staff Member', key: 'name', align: 'start' },
  { title: 'Role', key: 'role', align: 'start' },
  { title: 'Phone', key: 'phone', align: 'start' },
  { title: 'Status', key: 'status', align: 'center' },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

const initials = (name) => name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)

const openAddDialog = () => {
  isEditing.value = false
  form.value = { name: '', role: store.roles[0], phone: '', status: 'Active' }
  dialog.value = true
}

const openEditDialog = (item) => {
  isEditing.value = true
  form.value = { ...item }
  dialog.value = true
}

const confirmDelete = (item) => {
  selectedItem.value = item
  deleteDialog.value = true
}

const save = () => {
  if (isEditing.value) {
    store.updateStaff(form.value)
  } else {
    store.addStaff(form.value)
  }
  dialog.value = false
}

const deleteItem = () => {
  store.deleteStaff(selectedItem.value.id)
  deleteDialog.value = false
}
</script>
