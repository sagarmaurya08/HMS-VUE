<template>
  <div class="container mt-2">
    <div class="col-12">
      <h4 class="mb-4 me-3">
        <span class="text-2xl font-bold">Manage User Roles</span>
      </h4>   
    </div>
    <div v-if="userRoleStore.errors" class="alert alert-danger py-2">
        {{ userRoleStore.errors }}
    </div> 
    <!-- Loading State -->
    <div v-if="userRoleStore.isLoading" class="alert alert-info">Loading Users...</div>

    <!-- Empty Data State -->
    <div v-else-if="userRoleStore.users.length === 0" class="alert alert-warning" role="alert">
      <strong>No users found.</strong> The list is currently empty.
    </div>

    <!-- Data Display State -->
    <div v-else class="row g-2">
      <div class="col-12">
        <div class="card-body p-0">
          <table class="table table-striped">
            <thead>
              <tr>
                <th style="width: 10px">#</th>
                <th>User</th>
                <th>Email</th>
                <th>Roles</th>
                <th>@action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(userRow, index) in userRoleStore.users" :key="userRow.id">
                <td>{{ index + 1 }}</td>
                <td class="text-capitalize">{{ userRow.name }}</td>
                <td>{{ userRow.email }}</td>
                <td>
                  <span v-if="userRow.roles && userRow.roles.length">
                    {{ userRow.roles.map(r => r.name).join(', ') }}
                  </span>
                  <span v-else>No roles</span>
                </td>
                <td>
                  <span 
                    @click.prevent="userRoleStore.findUserRoleData(userRow.id)" 
                    role="button" 
                    class="badge text-bg-primary">
                    Add Roles
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Role Assignment Section -->
    <div class="p-4">
      <div v-if="userRoleStore.selectedUserRoles">
        <h3 class="h5 mb-3">
          <span v-if="userRoleStore.selectedUserName" class="text-capitalize text-primary">
            {{ userRoleStore.selectedUserName }}
          </span>
          (Assigned Role)
        </h3>

        <!-- Roles Grid -->
        <div class="row g-3">
          <div
            v-for="role in userRoleStore.roles"
            :key="role.id"
            class="col-6 col-sm-4 col-md-3 col-lg-2"
          >
            <div class="card shadow-sm border-0 h-100 text-center">
              <div class="card-body p-3">
                <div class="form-check d-flex flex-column align-items-center">
                  <input
                    class="form-check-input mb-2"
                    type="checkbox"
                    :id="'role-' + role.id"
                    :checked="userRoleStore.assignedRoles.includes(role.id)"
                    @change="userRoleStore.toggleRole(role.id)"
                  />
                  <label
                    class="form-check-label text-muted small"
                    :for="'role-' + role.id"
                  >
                    {{ role.name }}
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useUserRoleStore } from '@/stores/userRoleStore'

const userRoleStore = useUserRoleStore()

onMounted(async () => {
  await userRoleStore.fetchUsers()
  //await userRoleStore.fetchRoles()
})
</script>
