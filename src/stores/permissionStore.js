// src/stores/permissionStore.js
import { defineStore } from 'pinia'
import { handleSuccess, handleError } from '@/helpers/response'
import { ref } from 'vue'
import api from '../api.js'

export const usePermissionStore = defineStore('permissionStore', () => {
  const permissions = ref([])
  const isLoading = ref(false)
  const selectedData = ref({})
  const errors1 = ref('')
  const modalErrors = ref({})
  const AddModalVisible = ref(false)
   
  // Load all permissions
  const loadPermissions = async () => {
    isLoading.value = true
    try {
      const res = await api.get('/permissions')
      console.log('api result: ', res)
      const result = handleSuccess(res)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
          permissions.value = result.data.permission || []
        }
        else{
          permissions.value = result.data.data.permission || []
        }
      }
    } catch (err) {
      const result = handleError(err)
      errors1.value = result.errors || result.message 
    } finally {
      isLoading.value = false 
    }
    console.log('permissions:', permissions)
  } 

  // Create new permission
  const createPermission = async (data) => {
    try {
      const response = await api.post('/permissions', data)
      const result = handleSuccess(response)
      console.log('add res: ', result)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)){
        await loadPermissions()
        AddModalVisible.value = false
        selectedData.value = {}
      }
    } catch (err) {
      const result = handleError(err)
      console.log('ghghghgh', result)
      if (result.errors) {
        modalErrors.value = result.errors
      }
      else if (typeof result.message === 'string') {
        modalErrors.value = result.message
      }
       else {
        modalErrors.value = 'Something went wrong.'
      }
    }
  }

  // Update existing permission
  const updatePermission = async (data) => {
    try {
      const updated = await api.put(`/permissions/${data.id}`, data)
      const result = handleSuccess(updated)
      console.log('result: ', result)
      if (result.status && result.statusCode === 200) {
        await loadPermissions()
        AddModalVisible.value = false
      }
    } catch (err) {
      console.error('Error updating permission:', err)
      const result = handleError(err)
      if (result.errors) {
        modalErrors.value = result.errors
      }
      else if (typeof result.message === 'string') {
        modalErrors.value = result.message
      }
       else {
        modalErrors.value = 'Something went wrong.'
      }
    }
  }

  // Delete permission
  const deletePermission = async (id) => {
    if (!confirm('Are you sure you want to delete this permission?')) return
    try {
      const res = await api.delete(`/permissions/${id}`)
      const result = handleSuccess(res)
      console.log('result: ', result)
      if (result.status && result.statusCode === 200) {
        permissions.value = permissions.value.filter(p => p.id !== id)
      }
    } catch (err) {
      console.error('Error deleting permission:', err)
      const result = handleError(err)
      errors1.value = result.errors || result.message 
    }
  }

  // Modal Handlers
  const openAddModal = () => {
    selectedData.value = {}
    AddModalVisible.value = true
  }

  const editPermission = (id) => {
    const perm = permissions.value.find(r => r.id === id)
    selectedData.value = { ...perm }
    AddModalVisible.value = true
  }

  const closeAddModal = () => {
    AddModalVisible.value = false
  }

  return {
    permissions,
    isLoading,
    errors1,
    selectedData,
    AddModalVisible,
    loadPermissions,
    createPermission,
    updatePermission,
    deletePermission,
    openAddModal,
    closeAddModal,
    editPermission,
    modalErrors
  }
})
