import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { handleSuccess, handleError } from '@/helpers/response'
import api from '../api.js'

export const useRoleStore = defineStore('roleStore', () => {
  const roles = ref([])
  const isLoading = ref(true) 
  const isModalVisible = ref(false);
  const AddModalVisible = ref(false);
  const selectedRole = ref({})
  const errors = ref('')
  const modalErrors = ref({})
  const errors1 = ref('')

  //const roles = ref([])
  const selectedRoleName = ref('')
  //const isLoading = ref(true)
  const permissions = ref([])
  const selectedRolePermission = ref(null)
  const assignedPermissions = ref([])


  const loadRoles = async () => {
    try {
      const foundRoles = await api.get('/roles')
      console.log('found role: ', foundRoles)
      const result = handleSuccess(foundRoles)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
          roles.value = result.data.role || []
        }
        else{
          roles.value = result.data.data.role || []
        }
      }
    } catch (err) {
        console.error('found roles:', err)
        const result = handleError(err)
        errors.value = result.errors || result.message 
       
    } finally {
        isLoading.value = false
    }
  }

  // Edit role (open modal with data)
  const editRole = (id) => {
    const role = roles.value.find(r => r.id === id)
    selectedRole.value = { ...role } // copy existing data
    AddModalVisible.value = true
  }

  const createRole = async (formData) => {
      try{
          const createdRole = await api.post('/roles', formData)
          const result = handleSuccess(createdRole)
          if (result.status && (result.statusCode === 200 || result.statusCode === 201)){
            AddModalVisible.value = false
            selectedRole.value = {}
            await loadRoles()
          }
      } 
      catch (err) {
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

  //update role
  const updateRole = async (data) => {
      try{
          const updatedRole = await api.put(`/roles/${data.id}`, data)
          //console.log('updatedRole:', updatedRole) 
          const result = handleSuccess(updatedRole)
          console.log('result: ', result)
          if (result.status && result.statusCode === 200) {
            await loadRoles()
            AddModalVisible.value = false
          }
      } 
      catch (err) {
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

  //delete role function....
  const deleteRole = async (id) => {
    if (!confirm('Are you sure you want to delete this role?')) return

    try {
      // Send DELETE request to CodeIgniter API
      const deleteresult = await api.delete(`/roles/${id}`)
      const result = handleSuccess(deleteresult)
      if (result.status && result.statusCode === 200) {
        roles.value = roles.value.filter(p => p.id !== id)
      }
    } catch (err) {
      const result = handleError(err)
      errors.value = result.errors || result.message 
    }
  }

  // --- Add Modal Handlers ---
  const openAddModal = () => { 
    AddModalVisible.value = true;
  };

  const closeAddModal = () => {
    AddModalVisible.value = false;
  };


// this is role permission start Headers.apply.
  const fetchRoles = async () => {
    try {
      const response = await api.get('/role/permissions')
      const result = handleSuccess(response)
      console.log('resultss: ', result)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
          roles.value = result.data.rolePermission || []
          permissions.value = result.data.permission || []
        }
        else{
          roles.value = result.data.data.rolePermission || []
          permissions.value = result.data.data.permission || []
        }
      }
    } catch (err) {
      const result = handleError(err)
      errors1.value = result.errors || result.message 
    } finally {
          isLoading.value = false
    }
  }

  const findRoleIdData = async (roleId) => {
      selectedRolePermission.value = roleId
      try {
          const response = await api.get(`/roles/${roleId}/permissions`)
          console.log('resultssAA: ', response)
          const result = handleSuccess(response)
          if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
            if(Array.isArray(result.data)){
              selectedRoleName.value = result.data.selectedRole
              assignedPermissions.value = result.data.permissions.map(p => p.id)
            }
            else{
              selectedRoleName.value = result.data.data.selectedRole
              assignedPermissions.value = result.data.data.permissions.map(p => p.id)
            }
          }
      } catch (err) {
          const result = handleError(err)
          errors1.value = result.errors || result.message 
      }
  }

  // toggle permission (assign/remove)
  const togglePermission = async (permissionId) => {
      if (!selectedRolePermission.value) return

      const hasPermission = assignedPermissions.value.includes(permissionId)

      if (hasPermission) {
        try{
        // remove
        const aa = await api.delete(`/role/permission/${selectedRolePermission.value}/${permissionId}`)
        console.log('permission remove function run', aa)
        }
        catch(err){
          const result = handleError(err)
          errors1.value = result.errors || result.message 
        }
      } 
      else {
        try{
          // add
          const ab = await api.post(`/roles/${selectedRolePermission.value}/permissions/add`, {
              permission_id: permissionId,
          })
          console.log('permission add function run', ab)
        }
        catch(err){
          const result = handleError(err)
          errors1.value = result.errors || result.message 
        }
      }

      await findRoleIdData(selectedRolePermission.value)
      await fetchRoles()

  }

  return {
    roles,
    isLoading,
    isModalVisible,
    AddModalVisible,
    selectedRole,
    loadRoles,
    editRole,
    deleteRole,
    createRole,
    updateRole,
    openAddModal,
    closeAddModal,

    fetchRoles,
    //fetchPermissions,
    findRoleIdData,
    togglePermission,
    selectedRoleName,
    permissions,
    assignedPermissions, 
    selectedRolePermission,
    errors,
    errors1,
    modalErrors
    
  }
})