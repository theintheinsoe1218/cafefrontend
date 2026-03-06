<template>
  <div class="fill-height bg-primary d-flex align-center justify-center">
    <v-card width="450" rounded="xl" class="pa-10 elevation-24">
      <div class="text-center mb-8">
        <v-avatar color="primary" size="80" class="mb-4">
          <v-icon size="48" color="white">mdi-coffee</v-icon>
        </v-avatar>
        <h1 class="text-h4 font-weight-black text-primary">Café POS</h1>
        <p class="text-grey">Sign in to your account</p>
      </div>

      <v-form @submit.prevent="login">
        <v-text-field
          label="Username"
          prepend-inner-icon="mdi-account-outline"
          variant="outlined"
          rounded="lg"
          class="mb-4"
        ></v-text-field>

        <v-text-field
          label="Password"
          type="password"
          prepend-inner-icon="mdi-lock-outline"
          variant="outlined"
          rounded="lg"
          class="mb-6"
        ></v-text-field>

        <v-btn
          block
          color="primary"
          size="x-large"
          rounded="xl"
          type="submit"
          class="mb-4"
        >
          Login
        </v-btn>
        
        <v-divider class="mb-4"></v-divider>
        
        <div class="text-center">
          <v-btn variant="text" size="small" class="text-grey">Forgot Password?</v-btn>
        </div>
      </v-form>
    </v-card>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const login = () => router.push('/pos')
</script>
