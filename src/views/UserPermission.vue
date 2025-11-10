<template>
  <div class="container mt-2">
    <div class="col-12">
      <h4 class="mb-4 me-3">
        <span class="text-2xl font-bold">Manage User Permissions</span>
      </h4>   
    </div>
    <div v-if="store.errors.length" class="alert alert-danger py-2">
        {{ store.errors }}
    </div>

    <div v-if="store.isLoading" class="alert alert-info">Loading Users...</div>

    <div v-else-if="store.users.length === 0" class="alert alert-warning">
      <strong>No users found.</strong> The list is currently empty.
    </div>

    <div v-else class="row g-2">
      <div class="col-12">
        <div class="card-body p-0">
          <table class="table table-striped">
            <thead>
              <tr>
                <th style="width: 10px">#</th>
                <th>User</th>
                <th>Email</th>
                <th>Permissions</th>
                <th>@action</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="(userRow, index) in store.users" :key="userRow.id">
                <td>{{ index + 1 }}</td>
                <td class="text-capitalize">{{ userRow.name }}</td>
                <td>{{ userRow.email }}</td>
                <td>
                  <span v-if="userRow.permissions && userRow.permissions.length">
                    {{ userRow.permissions.map(p => p.slug).join(', ') }}
                  </span>
                  <span v-else>No permissions</span>
                </td>
                <td>
                  <span 
                    @click.prevent="store.findUserPermissionData(userRow.id)" 
                    role="button" 
                    class="badge text-bg-primary">
                    Add Permissions
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <!-- Permission Assignment Section -->
    <div class="p-4">
      <div v-if="store.selectedUserId">
        <h3 class="h5 mb-3">
          <span v-if="store.selectedUserName" class="text-capitalize text-primary">
            {{ store.selectedUserName }}
          </span>
          (Assigned Permissions)
        </h3>

        <div class="row g-3">
          <div
            v-for="perm in store.permissions"
            :key="perm.id"
            class="col-6 col-sm-4 col-md-3 col-lg-2"
          >
            <div class="card shadow-sm border-0 h-100 text-center">
              <div class="card-body p-3">
                <div class="form-check d-flex flex-column align-items-center">
                  <input
                    class="form-check-input mb-2"
                    type="checkbox"
                    :id="'perm-' + perm.id"
                    :checked="store.assignedPermissions.includes(perm.id)"
                    @change="store.togglePermission(perm.id)"
                  />
                  <label
                    class="form-check-label text-muted small"
                    :for="'perm-' + perm.id"
                  >
                    {{ perm.slug }}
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
import { useUserPermissionStore } from '@/stores/userPermissionStore'

const store = useUserPermissionStore()

onMounted(async () => {
  await store.fetchUsers()
})
</script>
