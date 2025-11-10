<template>
    <div class="container mt-2">
    <div class="col-12">
        <h4 class="mb-4 me-3">
            <span class="text-2xl font-bold">Manage Role Permissions</span>
        </h4>   
    </div>
    <div v-if="roleStore.errors1" class="alert alert-danger py-2">
        {{ roleStore.errors1 }}
    </div>

    <!-- Loading State -->
    <div v-if="roleStore.isLoading" class="alert alert-info">Loading Roles Tab...</div>

    <!-- Empty Data State -->
    <div v-else-if="roleStore.roles.length === 0" class="alert alert-warning" role="alert">
      <strong>No roles found.</strong> The list is currently empty.
    </div>

    <!-- Data Display State -->
    <div v-else class="row g-2">
      <div class="col-12" > 
        <div class="card-body p-0">
            <table class="table table-striped">
                <thead>
                <tr>
                    <th style="width: 10px">#</th>
                    <th>Role</th>
                    <th>Permissions</th>
                    <th>@action</th>
                </tr>
                </thead>
                <tbody>
                    <tr v-for="(roleRow, index) in roleStore.roles" :key="roleRow.id">
                        <td>{{ index + 1 }}</td>
                        <td class="text-capitalize">{{ roleRow.name }}</td>
                        <td>
                            <span v-if="roleRow.permissions && roleRow.permissions.length">
                            {{ roleRow.permissions.map(p => p.slug).join(',  ') }}
                            </span>
                            <span v-else>No permission</span>
                        </td>
                        <td>
                            <span @click.prevent="roleStore.findRoleIdData(roleRow.id)" role="button" class="badge text-bg-primary">Add Permissions</span>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
      </div>
    </div>
  </div>

  <div class="p-4">
  <div v-if="roleStore.selectedRolePermission">
    <h3 class="h5 mb-3">
      <span v-if="roleStore.selectedRoleName" class="text-capitalize text-primary">{{ roleStore.selectedRoleName }}</span> Permissions
    </h3>

    <!-- Permissions Grid -->
    <div class="row g-3">
      <div
        v-for="perm in roleStore.permissions"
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
                :checked="roleStore.assignedPermissions.includes(perm.id)"
                @change="roleStore.togglePermission(perm.id)"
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


</template>


<script setup>
import { ref, onMounted } from 'vue'
import { useRoleStore } from '@/stores/roleStore'

const roleStore = useRoleStore();

onMounted(async () => {
  await roleStore.fetchRoles()
})
</script>


