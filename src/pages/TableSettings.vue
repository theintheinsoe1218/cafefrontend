<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-6">
          <v-btn icon="mdi-arrow-left" variant="text" to="/settings" class="mr-2"></v-btn>
          <h1 class="text-h4 font-weight-black text-primary">Table Management</h1>
          <v-spacer></v-spacer>
          <v-btn color="primary" prepend-icon="mdi-plus" variant="flat" rounded="xl" @click="openAddDialog">
            Add Table
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card rounded="xl" class="border" flat>
          <v-data-table :headers="headers" :items="store.tables" class="elevation-0" hover>
            <template v-slot:item.status="{ item }">
              <v-chip :color="statusColor(item.status)" size="small" variant="flat" class="font-weight-bold">
                {{ item.status }}
              </v-chip>
            </template>
            <template v-slot:item.capacity="{ item }">
              <div class="d-flex align-center">
                <v-icon size="small" class="mr-1" color="grey">mdi-account-multiple</v-icon>
                {{ item.capacity }}
              </div>
            </template>
            <template v-slot:item.qr="{ item }">
              <v-btn
                icon="mdi-qrcode"
                variant="tonal"
                color="primary"
                size="small"
                @click="showQr(item)"
              ></v-btn>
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
    <v-dialog v-model="dialog" max-width="420">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">
          {{ isEditing ? 'Edit Table' : 'Add Table' }}
        </v-card-title>
        <v-card-text class="px-0 pb-0">
          <v-text-field
            v-model="form.name"
            label="Table Name"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-text-field
            v-model.number="form.capacity"
            label="Capacity (seats)"
            type="number"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-select
            v-model="form.status"
            :items="['Available', 'Occupied', 'Reserved']"
            label="Status"
            variant="outlined"
            rounded="lg"
          ></v-select>
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="dialog = false">Cancel</v-btn>
          <v-btn color="primary" variant="flat" rounded="xl" :disabled="!form.name || !form.capacity" @click="save">Save</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">Confirm Delete</v-card-title>
        <v-card-text class="px-0">
          Are you sure you want to delete "<strong>{{ selectedItem?.name }}</strong>"?
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="flat" rounded="xl" @click="deleteItem">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- QR Code Dialog -->
    <v-dialog v-model="qrDialog" max-width="380">
      <v-card rounded="xl" class="pa-6 text-center">
        <div class="d-flex justify-end mb-2">
          <v-btn icon="mdi-close" variant="text" size="small" @click="qrDialog = false"></v-btn>
        </div>
        <v-icon size="40" color="primary" class="mb-2">mdi-qrcode-scan</v-icon>
        <div class="text-h5 font-weight-bold mb-1">{{ qrTable?.name }}</div>
        <div class="text-grey text-caption mb-6">Scan this QR code to order from this table</div>

        <div class="d-flex justify-center mb-6">
          <v-img
            :src="qrImageUrl"
            width="220"
            height="220"
            class="rounded-xl border"
          ></v-img>
        </div>

        <div class="bg-grey-lighten-4 rounded-lg pa-3 mb-6">
          <div class="text-caption text-grey mb-1">Order URL</div>
          <div class="text-body-2 font-weight-bold text-truncate">{{ qrUrl }}</div>
        </div>

        <v-btn
          block
          color="primary"
          variant="flat"
          rounded="xl"
          prepend-icon="mdi-printer"
          @click="printQr"
        >
          Print QR Code
        </v-btn>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useTableStore } from '@/stores/tables'

const store = useTableStore()
const dialog = ref(false)
const deleteDialog = ref(false)
const qrDialog = ref(false)
const isEditing = ref(false)
const selectedItem = ref(null)
const qrTable = ref(null)

const form = ref({ name: '', capacity: 4, status: 'Available' })

const headers = [
  { title: 'Table Name', key: 'name', align: 'start' },
  { title: 'Capacity', key: 'capacity', align: 'center' },
  { title: 'Status', key: 'status', align: 'center' },
  { title: 'QR Code', key: 'qr', sortable: false, align: 'center' },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

const statusColor = (status) => {
  if (status === 'Available') return 'success'
  if (status === 'Occupied') return 'error'
  return 'warning'
}

const qrUrl = computed(() => {
  if (!qrTable.value) return ''
  const base = window.location.origin
  return `${base}/order?table=${qrTable.value.id}&name=${encodeURIComponent(qrTable.value.name)}`
})

const qrImageUrl = computed(() => {
  if (!qrUrl.value) return ''
  return `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(qrUrl.value)}&size=220x220&margin=10&color=4E342E`
})

const showQr = (table) => {
  qrTable.value = table
  qrDialog.value = true
}

const printQr = () => {
  const win = window.open('', '_blank')
  win.document.write(`
    <html><head><title>QR - ${qrTable.value.name}</title>
    <style>body{font-family:sans-serif;text-align:center;padding:40px} h2{color:#4E342E} p{color:#888;font-size:14px}</style>
    </head><body>
      <h2>${qrTable.value.name}</h2>
      <p>Scan to place your order</p>
      <img src="${qrImageUrl.value}" width="220" height="220" />
      <p style="margin-top:12px;font-size:12px">${qrUrl.value}</p>
    </body></html>
  `)
  win.document.close()
  win.print()
}

const openAddDialog = () => {
  isEditing.value = false
  form.value = { name: '', capacity: 4, status: 'Available' }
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
    store.updateTable(form.value)
  } else {
    store.addTable(form.value)
  }
  dialog.value = false
}

const deleteItem = () => {
  store.deleteTable(selectedItem.value.id)
  deleteDialog.value = false
}
</script>
