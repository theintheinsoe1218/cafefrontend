<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-6">
          <v-btn icon="mdi-arrow-left" variant="text" to="/settings" class="mr-2"></v-btn>
          <h1 class="text-h4 font-weight-black text-primary">Product Management</h1>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            variant="flat"
            rounded="xl"
            @click="openAddDialog"
          >
            Add Product
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card rounded="xl" class="border" flat>
          <v-data-table
            :headers="headers"
            :items="store.products"
            class="elevation-0"
            hover
          >
            <template v-slot:item.image="{ item }">
              <v-avatar size="50" rounded="lg" class="border">
                <v-img :src="item.image" cover></v-img>
              </v-avatar>
            </template>

            <template v-slot:item.price="{ item }">
              <span class="font-weight-bold">${{ item.price.toFixed(2) }}</span>
            </template>

            <template v-slot:item.category="{ item }">
              <v-chip size="small" variant="flat" color="secondary">{{ item.category }}</v-chip>
            </template>

            <template v-slot:item.actions="{ item }">
              <v-btn
                icon="mdi-pencil-outline"
                variant="text"
                color="primary"
                size="small"
                @click="openEditDialog(item)"
              ></v-btn>
              <v-btn
                icon="mdi-delete-outline"
                variant="text"
                color="error"
                size="small"
                @click="confirmDelete(item)"
              ></v-btn>
            </template>
          </v-data-table>
        </v-card>
      </v-col>
    </v-row>

    <!-- Add/Edit Dialog -->
    <v-dialog v-model="dialog" max-width="500">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">
          {{ isEditing ? 'Edit Product' : 'Add Product' }}
        </v-card-title>
        <v-card-text class="px-0 pb-0">
          <v-text-field
            v-model="productForm.name"
            label="Product Name"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-text-field
            v-model.number="productForm.price"
            label="Price"
            prefix="$"
            type="number"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-text-field>
          <v-select
            v-model="productForm.category"
            :items="store.categories"
            label="Category"
            variant="outlined"
            rounded="lg"
            class="mb-2"
          ></v-select>
          <v-text-field
            v-model="productForm.image"
            label="Image URL"
            variant="outlined"
            rounded="lg"
            hint="Enter a URL for the product image"
            persistent-hint
          ></v-text-field>
          
          <div v-if="productForm.image" class="mt-4 border rounded-lg overflow-hidden" style="height: 150px;">
            <v-img :src="productForm.image" cover height="150">
              <template v-slot:placeholder>
                <div class="d-flex align-center justify-center fill-height">
                  <v-progress-circular indeterminate color="primary"></v-progress-circular>
                </div>
              </template>
            </v-img>
          </div>
        </v-card-text>
        <v-card-actions class="px-0 pt-6">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="dialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            variant="flat"
            rounded="xl"
            :disabled="!isValid"
            @click="saveProduct"
          >
            Save
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Delete Confirmation -->
    <v-dialog v-model="deleteDialog" max-width="400">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">Confirm Delete</v-card-title>
        <v-card-text class="px-0">
          Are you sure you want to delete "<strong>{{ selectedProduct?.name }}</strong>"?
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="flat" rounded="xl" @click="deleteProduct">Delete</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePosStore } from '@/stores/pos'

const store = usePosStore()
const dialog = ref(false)
const deleteDialog = ref(false)
const isEditing = ref(false)
const selectedProduct = ref(null)

const productForm = ref({
  id: null,
  name: '',
  price: 0,
  category: '',
  image: ''
})

const headers = [
  { title: 'Image', key: 'image', align: 'start', sortable: false },
  { title: 'Product Name', key: 'name', align: 'start' },
  { title: 'Category', key: 'category', align: 'start' },
  { title: 'Price', key: 'price', align: 'end' },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

const isValid = computed(() => {
  return productForm.value.name && productForm.value.price > 0 && productForm.value.category
})

const openAddDialog = () => {
  isEditing.value = false
  productForm.value = {
    id: null,
    name: '',
    price: 0,
    category: store.categories[0] || '',
    image: 'https://images.unsplash.com/photo-1510707577719-eaef21342674?w=400'
  }
  dialog.value = true
}

const openEditDialog = (product) => {
  isEditing.value = true
  productForm.value = { ...product }
  dialog.value = true
}

const confirmDelete = (product) => {
  selectedProduct.value = product
  deleteDialog.value = true
}

const saveProduct = () => {
  if (isEditing.value) {
    store.updateProduct(productForm.value)
  } else {
    store.addProduct(productForm.value)
  }
  dialog.value = false
}

const deleteProduct = () => {
  if (selectedProduct.value) {
    store.deleteProduct(selectedProduct.value.id)
  }
  deleteDialog.value = false
}
</script>
