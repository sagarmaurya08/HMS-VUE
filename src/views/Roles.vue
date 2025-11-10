<template>
  <div class="container mt-2">
    <div class="col-12">
        <h4 class="mb-4 me-3">
            <span>Role List</span>
            <span @click.prevent="roleStore.openAddModal" class="float-end btn btn-primary me-3">Add Permission</span>
        </h4>   
    </div>
    <div v-if="roleStore.errors" class="alert alert-danger py-2">
        {{ roleStore.errors }}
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
                    <th>Name</th>
                    <th>Slug</th>
                    <th>Description</th>
                    <th colspan="2">Action</th>
                </tr>
                </thead>
                <tbody>
                <tr v-for="(roleRow, index) in roleStore.roles" :key="roleRow.id">
                    <td>{{ index+1 }}</td>
                    <td>{{ roleRow.name }}</td>
                    <td>{{ roleRow.slug }}</td>
                    <td>{{ roleRow.description }}</td>
                    <td>
                        <a role="button" @click="roleStore.editRole(roleRow.id)" class="text-decoration-none">Edit</a>
                        <a role="button" @click="roleStore.deleteRole(roleRow.id)" class="text-decoration-none mx-2"> Delete </a>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
      </div> 
    </div>
    <AddRoleModal  
      :visible="roleStore.AddModalVisible"
      :roleData="roleStore.selectedRole"  
      @close="roleStore.closeAddModal"
      @create="roleStore.createRole"
      @update="roleStore.updateRole"
      :errors ="roleStore.modalErrors"
    />
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRoleStore } from '@/stores/roleStore'
import AddRoleModal from '@/components/User/AddRoleModal.vue'

const roleStore = useRoleStore()

onMounted(() => {
  
  roleStore.loadRoles()
})

</script>