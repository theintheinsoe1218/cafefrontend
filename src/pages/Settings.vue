<template>
  <v-container fluid class="pa-6">
    <v-row>
      <v-col cols="12">
        <h1 class="text-h4 font-weight-black text-primary mb-6">Settings</h1>
      </v-col>
    </v-row>

    <v-row>
      <v-col cols="12" md="6" lg="4">
        <v-card rounded="xl" class="pa-6 border" flat hover to="/settings/categories">
          <div class="d-flex align-center">
            <v-btn color="primary" icon="mdi-shape-outline" variant="flat" rounded="lg" class="mr-4"></v-btn>
            <div>
              <div class="text-h6 font-weight-bold">Categories</div>
              <div class="text-grey text-caption">Manage product categories</div>
            </div>
            <v-spacer></v-spacer>
            <v-icon color="grey">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" lg="4">
        <v-card rounded="xl" class="pa-6 border" flat hover to="/settings/products">
          <div class="d-flex align-center">
            <v-btn color="primary" icon="mdi-package-variant-closed" variant="flat" rounded="lg" class="mr-4"></v-btn>
            <div>
              <div class="text-h6 font-weight-bold">Products</div>
              <div class="text-grey text-caption">Manage items and pricing</div>
            </div>
            <v-spacer></v-spacer>
            <v-icon color="grey">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" lg="4">
        <v-card rounded="xl" class="pa-6 border" flat hover to="/settings/tables">
          <div class="d-flex align-center">
            <v-btn color="primary" icon="mdi-table-chair" variant="flat" rounded="lg" class="mr-4"></v-btn>
            <div>
              <div class="text-h6 font-weight-bold">Tables</div>
              <div class="text-grey text-caption">Manage dining tables</div>
            </div>
            <v-spacer></v-spacer>
            <v-icon color="grey">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" lg="4">
        <v-card rounded="xl" class="pa-6 border" flat hover to="/settings/staff">
          <div class="d-flex align-center">
            <v-btn color="primary" icon="mdi-account-group-outline" variant="flat" rounded="lg" class="mr-4"></v-btn>
            <div>
              <div class="text-h6 font-weight-bold">Staff</div>
              <div class="text-grey text-caption">Manage roles and permissions</div>
            </div>
            <v-spacer></v-spacer>
            <v-icon color="grey">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" lg="4">
        <v-card rounded="xl" class="pa-6 border" flat hover to="/settings/users">
          <div class="d-flex align-center">
            <v-btn color="primary" icon="mdi-account-key-outline" variant="flat" rounded="lg" class="mr-4"></v-btn>
            <div>
              <div class="text-h6 font-weight-bold">User Accounts</div>
              <div class="text-grey text-caption">Manage login accounts</div>
            </div>
            <v-spacer></v-spacer>
            <v-icon color="grey">mdi-chevron-right</v-icon>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
</script>
