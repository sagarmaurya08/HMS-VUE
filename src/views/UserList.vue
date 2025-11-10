<template>
  <div class="container mt-3">
    <div class="d-flex justify-content-between align-items-center mb-3">
      <h4>User List</h4>
      <button class="btn btn-primary" @click.prevent="userStore.openAddModal">
        Add User
      </button>
    </div>

    <!-- Error Message -->
    <div v-if="userStore.errors" class="alert alert-danger py-2">
      {{ userStore.errors }}
    </div>

    <!-- Loading State -->
    <div v-if="userStore.isLoading" class="alert alert-info py-2">
      Loading Users...
    </div>

    <!-- Empty Data -->
    <div v-else-if="userStore.users.length === 0" class="alert alert-warning">
      <strong>No users found.</strong> The list is currently empty.
    </div>

    <!-- Data Table -->
    <div v-else class="table-responsive">
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th style="width: 50px;">#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>permission</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(user, index) in userStore.users" :key="user.id">
            <td>{{ index + 1 }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>
                <RouterLink 
                    to="/user/userRole" 
                    class="badge text-bg-primary text-decoration-none" 
                    role="button"
                >
                    Assign Roles
                </RouterLink>
            </td>
            <td>
                <RouterLink 
                    to="/user/userPermission" 
                    class="badge text-bg-primary text-decoration-none" 
                    role="button"
                >
                    Assign Permissions
                </RouterLink>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Add/Edit Modal -->
    <AddUserModal
      :visible="userStore.addModalVisible"
      :errors="userStore.modalErrors"
      @close="userStore.closeAddModal"
      @create="userStore.createUser"
    />
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserStore } from '@/stores/userStore'
import AddUserModal from '@/components/User/AddUserModal.vue'

const userStore = useUserStore()

onMounted(() => {
  userStore.loadUsers()
})
</script>
