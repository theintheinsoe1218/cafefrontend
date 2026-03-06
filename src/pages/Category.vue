<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <div class="d-flex align-center mb-6">
          <v-btn icon="mdi-arrow-left" variant="text" to="/settings" class="mr-2"></v-btn>
          <h1 class="text-h4 font-weight-black text-primary">Category Management</h1>
          <v-spacer></v-spacer>
          <v-btn
            color="primary"
            prepend-icon="mdi-plus"
            variant="flat"
            rounded="xl"
            @click="openAddDialog"
          >
            Add Category
          </v-btn>
        </div>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12">
        <v-card rounded="xl" class="border" flat>
          <v-data-table
            :headers="headers"
            :items="categoriesList"
            class="elevation-0"
            hover
          >
            <template v-slot:item.name="{ item }">
              <span class="font-weight-bold">{{ item }}</span>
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
    <v-dialog v-model="dialog" max-width="400">
      <v-card rounded="xl" class="pa-6">
        <v-card-title class="px-0 pt-0 font-weight-bold text-h5">
          {{ isEditing ? 'Edit Category' : 'Add Category' }}
        </v-card-title>
        <v-card-text class="px-0 pb-0">
          <v-text-field
            v-model="categoryForm"
            label="Category Name"
            variant="outlined"
            rounded="lg"
            autofocus
          ></v-text-field>
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="dialog = false">Cancel</v-btn>
          <v-btn
            color="primary"
            variant="flat"
            rounded="xl"
            :disabled="!categoryForm"
            @click="saveCategory"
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
          Are you sure you want to delete the category "<strong>{{ selectedCategory }}</strong>"? 
          This will NOT delete products in this category but they will lose their category assignment.
        </v-card-text>
        <v-card-actions class="px-0 pt-4">
          <v-spacer></v-spacer>
          <v-btn variant="text" rounded="xl" @click="deleteDialog = false">Cancel</v-btn>
          <v-btn color="error" variant="flat" rounded="xl" @click="deleteCategory">Delete</v-btn>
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
const oldCategoryName = ref('')
const categoryForm = ref('')
const selectedCategory = ref('')

const headers = [
  { title: 'Category Name', key: 'name', align: 'start' },
  { title: 'Actions', key: 'actions', sortable: false, align: 'end' },
]

const categoriesList = computed(() => store.categories)

const openAddDialog = () => {
  isEditing.value = false
  categoryForm.value = ''
  dialog.value = true
}

const openEditDialog = (name) => {
  isEditing.value = true
  oldCategoryName.value = name
  categoryForm.value = name
  dialog.value = true
}

const confirmDelete = (name) => {
  selectedCategory.value = name
  deleteDialog.value = true
}

const saveCategory = () => {
  if (isEditing.value) {
    store.updateCategory(oldCategoryName.value, categoryForm.value)
  } else {
    store.addCategory(categoryForm.value)
  }
  dialog.value = false
}

const deleteCategory = () => {
  store.deleteCategory(selectedCategory.value)
  deleteDialog.value = false
}
</script>
