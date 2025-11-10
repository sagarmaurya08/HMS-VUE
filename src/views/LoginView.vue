<template>
  <div class="card card-outline card-primary container mt-5 py-4" style="max-width: 430px;">    
    <div class="card-header">
        <h4 class="text-center mb-4">Sign in to start your session</h4>
    </div>    
    <form @submit.prevent="handleLogin"> 
    <div class="card-body register-card-body p-4 py-2">
        <div v-if="authStore.errors && typeof authStore.errors === 'string'" class="alert alert-danger py-2">
            {{ authStore.errors }}
        </div> 
      <div class="mb-3">
        <label class="form-label">Email ID</label>
        <input type="email" v-model="loginData.email" class="form-control" placeholder="Enter email id" autocomplete="email" />
        <small v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.email" class="text-danger">{{ authStore.errors.email }}</small>
      </div>

      <div class="mb-3">
        <label class="form-label">Password</label>
        <input v-model="loginData.password" type="password" class="form-control" placeholder="Enter password" 
        autocomplete="current-password" /><small class="text-danger" v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.password">{{ authStore.errors.password }}</small>
      </div>

      <button type="submit" class="btn btn-primary w-100">Login</button>
      <div class="text-center mt-3">
        <small>Don't have an account? <router-link to="/register">Register here</router-link></small>
      </div>
    </div>
    </form> 
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useAuthStore } from '@/stores/authStore'
import { useRouter } from 'vue-router'

const router = useRouter()
const authStore = useAuthStore()

const loginData = ref({
  email: '',
  password: ''
})

const handleLogin = async () => {
  //console.log(loginData.value)
  await authStore.loginUser(loginData.value)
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
