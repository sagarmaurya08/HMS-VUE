<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow-sm p-4">
          <h4 class="text-center mb-4">Change Password</h4>

          <!-- Success Message -->
          <div v-if="authStore.success" class="alert alert-success py-2">
            {{ authStore.success }}
          </div>

          <!-- Error Message -->
          <div v-if="authStore.errors && typeof authStore.errors === 'string'" class="alert alert-danger py-2">
            {{ authStore.errors }}
          </div>

          <form @submit.prevent="handleChangePassword">
            <!-- Current Password -->
            <div class="mb-3">
              <label class="form-label fw-bold">Current Password</label>
              <input
                type="password"
                v-model="form.current_password"
                class="form-control"
                placeholder="Enter current password"
              />
              <small v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.current_password" class="text-danger">
                {{ authStore.errors.current_password }}
              </small>
            </div>

            <!-- New Password -->
            <div class="mb-3">
              <label class="form-label fw-bold">New Password</label>
              <input
                type="password"
                v-model="form.new_password"
                class="form-control"
                placeholder="Enter new password"
              />
              <small v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.new_password" class="text-danger">
                {{ authStore.errors.new_password }}
              </small>
            </div>

            <!-- Confirm Password -->
            <div class="mb-3">
              <label class="form-label fw-bold">Confirm Password</label>
              <input
                type="password"
                v-model="form.confirm_password"
                class="form-control"
                placeholder="Re-enter new password"
              />
              <small v-if="authStore.errors && typeof authStore.errors === 'object' && authStore.errors.confirm_password" class="text-danger">
                {{ authStore.errors.confirm_password }}
              </small>
            </div>

            <!-- Submit Button -->
            <div class="d-grid">
              <button type="submit" class="btn btn-primary" :disabled="authStore.isLoading">
                <span v-if="authStore.isLoading" class="spinner-border spinner-border-sm"></span>
                <span v-else>Update Password</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const authStore = useAuthStore()

const form = reactive({
  current_password: '',
  new_password: '',
  confirm_password: ''
})

const handleChangePassword = async () => {
  await authStore.changePassword(form)
}
</script>
