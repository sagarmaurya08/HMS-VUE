<template>
  <div class="card card-outline card-success container mt-5 py-3" style="max-width: 470px;">    
    <div class="card-header">
        <h4 class="text-center mb-4">Register a new membership</h4>
    </div>
    <form @submit.prevent="handleRegister"> 
       <div class="card-body register-card-body p-4 py-2">
            <div v-if="authStore.errors && typeof authStore.errors === 'string'" class="alert alert-danger py-2">
              {{ authStore.errors }}
            </div>
            <div v-if="authStore.success" class="alert alert-success py-2">
              {{ authStore.success }}
            </div>

            <div class="mb-3">
              <label class="form-label">Name</label>
              <input v-model="registerData.name" type="text" class="form-control" placeholder="Enter full name" autocomplete="name" />
              <small class="text-danger" v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.name">{{ authStore.errors.name }}</small>
            </div>

            <div class="mb-3">
              <label class="form-label">Email</label>
              <input v-model="registerData.email" type="email" class="form-control" placeholder="Enter email" autocomplete="email" />
              <small class="text-danger" v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.email">{{ authStore.errors.email }}</small>
            </div>

            <div class="mb-3">
              <label class="form-label">Password</label>
              <input v-model="registerData.password" type="password" class="form-control" placeholder="Enter password" autocomplete="new-password" />
              <small class="text-danger" v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.password">{{ authStore.errors.password }}</small>
            </div>

            <div class="mb-3">
              <label class="form-label">Confirm Password</label>
              <input v-model="registerData.confirm_password" type="text" class="form-control" placeholder="Enter phone number" autocomplete="tel" />
              <small class="text-danger" v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.confirm_password">{{ authStore.errors.confirm_password }}</small>
            </div>

            <button type="submit" class="btn btn-success w-100">Register</button>

            <div class="text-center mt-3">
            <small>Already have an account? <router-link to="/">Login here</router-link></small>
            </div>
        </div>
    </form> 
  </div>
</template>

<script setup>
import { onMounted, ref, watch } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'
//import axios from 'axios'
const authStore = useAuthStore()
const router = useRouter()

const registerData = ref({
  name: '',
  email: '',
  password: '',
  confirm_password: '',
})

// Watch success and redirect after successful registration
watch(() => authStore.success, (val) => {
  if (val) {
    setTimeout(() => router.push('/login'), 2000)
  }
})

const handleRegister = async () => {
  await authStore.registerUser(registerData.value)
}

onMounted(() => {
  authStore.errors = null
})
</script>

<style>
body {
  background-color: #f4f6f9;
}
</style>
