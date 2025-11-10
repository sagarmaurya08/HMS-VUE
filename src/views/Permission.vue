<template>
  <div class="container mt-2">
    <div class="col-12">
        <h4 class="mb-4 me-3">
            <span>Permission List</span>
            <span @click.prevent="permissionStore.openAddModal" class="float-end btn btn-primary me-3">Add Permission</span>
        </h4>   
    </div>
    <div v-if="permissionStore.errors1" class="alert alert-danger py-2">
        {{ permissionStore.errors1 }}
    </div>

    <!-- Loading State -->
    <div v-if="permissionStore.isLoading" class="alert alert-info">Loading Permissions...</div>

    <!-- Empty Data State -->
    <div v-else-if="permissionStore.permissions.length === 0" class="alert alert-warning" role="alert">
      <strong>No permissions found.</strong> The list is currently empty.
    </div>

    <!-- Data Display State -->
    <div v-else class="row g-2">
      <div class="col-12" >
        <div class="card-body p-0">
            <table class="table table-striped">
                <thead>
                <tr>
                    <th style="width: 10px">#</th>
                    <th>Name</th>
                    <th>Slug</th>
                    <th>Description</th>
                    <th colspan="2">Action</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="(permission, index) in permissionStore.permissions" :key="permission.id">
                  <td>{{ index + 1 }}</td>
                  <td>{{ permission.name }}</td>
                  <td>{{ permission.slug }}</td>
                  <td>{{ permission.description }}</td>
                  <td>
                    <a role="button" @click="permissionStore.editPermission(permission.id)" class="text-decoration-none">Edit</a>
                    <a role="button" @click="permissionStore.deletePermission(permission.id)" class="text-decoration-none mx-2">Delete</a>
                  </td>
                </tr>
                </tbody>
            </table>
        </div>
      </div>
    </div>
    <AddPermissionModal 
      :visible="permissionStore.AddModalVisible"
      :permissionData="permissionStore.selectedData"
      @close="permissionStore.closeAddModal"
      @create="permissionStore.createPermission"
      @update="permissionStore.updatePermission"
      :errors ="permissionStore.modalErrors"
    />
  </div>
</template>


<script setup>
import { onMounted } from 'vue'
import { usePermissionStore } from '@/stores/permissionStore'
import AddPermissionModal from '@/components/User/AddPermissionModal.vue'

const permissionStore = usePermissionStore()

onMounted(() => {
  permissionStore.loadPermissions()
})
</script>