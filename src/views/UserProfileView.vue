<template>
  <div class="container mt-4">
    <div class="col-12">
      <h4 class="mb-4">
        <span>User Profile</span>
      </h4>
    </div>

    <!-- Error or success messages -->
    <div v-if="userStore.errors && typeof userStore.errors === 'string'" class="alert alert-danger py-2">
      {{ userStore.error }}
    </div>

    <div v-if="userStore.success" class="alert alert-success py-2">
      {{ userStore.success }}
    </div>

    <!-- Loading state -->
    <div v-if="userStore.isLoading" class="alert alert-info">Loading profile...</div>

    <!-- Profile form -->
    <div v-else class="card shadow-sm p-3">
      <form @submit.prevent="userStore.updateProfile(form)">
        <div class="mb-3">
          <label class="form-label fw-bold">Name</label>
          <input type="text" v-model="form.name" class="form-control" placeholder="Enter name" />
          <small v-if="userStore.errors && typeof userStore.errors === 'object' && userStore.errors.name" class="text-danger">{{ userStore.errors.name }}</small>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Email</label>
          <input type="text" v-model="form.email" class="form-control" readonly/>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Phone</label>
          <input type="text" v-model="form.phone" class="form-control" placeholder="Enter phone number" />
          <small v-if="userStore.errors && typeof userStore.errors === 'object' && userStore.errors.phone" class="text-danger">{{ userStore.errors.phone }}</small>
        </div>
        
        <div class="mb-3">
            <label class="form-label fw-bold">Profession</label>
            <input v-model="form.profession" type="text" class="form-control" placeholder="Enter profession" />
            <small v-if="userStore.errors && typeof userStore.errors === 'object' && userStore.errors.profession" class="text-danger">{{ userStore.errors.profession }}</small>
        </div>

        <div class="mb-3">
            <label class="form-label fw-bold">Member Since</label>
            <select v-model="form.member_since" class="form-select">
                <option v-for="year in [2020, 2021, 2022, 2023, 2024, 2025, 2026]" :key="year" :value="year">
                {{ year }}
                </option>
            </select>
            <small v-if="userStore.errors && typeof userStore.errors === 'object' && userStore.errors.member_since" class="text-danger">
                {{ userStore.errors.member_since }}
            </small>
        </div>

        <div class="mb-3">
          <label class="form-label fw-bold">Address</label>
          <textarea v-model="form.address" rows="3" class="form-control" placeholder="Enter address"></textarea>
          <small v-if="userStore.errors && typeof userStore.errors === 'object' && userStore.errors.address" class="text-danger">{{ userStore.errors.address }}</small>
        </div>

        <div class="d-flex justify-content-end">
          <button type="submit" class="btn btn-primary" :disabled="userStore.isLoading">
            {{ userStore.isLoading ? 'Updating...' : 'Update Profile' }}
          </button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore' // create this next

const userStore = useUserStore()

// Form data (local copy)
const form = ref({
  name: '',
  phone: '',
  profession: '',
  member_since: '',
  address: ''
})

onMounted(async () => {
  await userStore.fetchProfile()
  if (userStore.user) {
    form.value = { ...userStore.user } // pre-fill form
  }
})
</script>

<style scoped>
.card {
  max-width: 600px;
  margin: auto;
}
</style>
