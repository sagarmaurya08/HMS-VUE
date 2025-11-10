import { defineStore } from 'pinia'
import { handleSuccess, handleError } from '@/helpers/response'
import api from '../api.js'

export const useUserPermissionStore = defineStore('userPermissionStore', {
  state: () => ({ 
    users: [],
    permissions: [],
    selectedUserId: null,
    selectedUserName: '',
    assignedPermissions: [],
    isLoading: false,
    errors: '' 
  }),

  actions: {
    async fetchUsers() {
      //this.isLoading = true
      try {
        const response = await api.get('/userPermissions')
        const result = handleSuccess(response)
        if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
          if(Array.isArray(result.data)){
            this.users = result.data.users || []
            this.permissions = result.data.permissions || []
          }
          else{
            this.users = result.data.data.users || []
            this.permissions = result.data.data.permissions || []
          }
        }
      } 
      catch(err){
        const result = handleError(err)
        this.errors = result.errors || result.message
      }
      finally {
        this.isLoading = false
      }
    },

    async findUserPermissionData(userId) {
      this.selectedUserId = userId
      try {
          const response = await api.get(`/users/${userId}/permissions`)
          console.log('resultssAA: ', response)
          const result = handleSuccess(response)
          if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
            if(Array.isArray(result.data)){
              this.selectedUserName = result.data.selectedPermission
              this.assignedPermissions = result.data.permissions.map(p => p.id)
            }
            else{
              this.selectedUserName = result.data.data.selectedPermission
              this.assignedPermissions = result.data.data.permissions.map(r => r.id)
            }
          }
      } catch (err) {
          const result = handleError(err)
          this.errors = result.errors || result.message 
      }
    },

    async togglePermission(permissionId) {
      if (!this.selectedUserId) return

      const hasPermission = this.assignedPermissions.includes(permissionId)
      console.log('hasspermission: ', hasPermission)
        if (hasPermission) {
            try{
                await api.delete(`/users/permissions/${this.selectedUserId}/${permissionId}`)
                this.assignedPermissions = this.assignedPermissions.filter(id => id !== permissionId)
            }
            catch(err){
              const result = handleError(err)
              this.errors = result.errors || result.message
            }
        } 
        else {
            try{
                await api.post(`/users/${this.selectedUserId}/permissions/add`, { permission_id: permissionId })
                this.assignedPermissions.push(permissionId)
            } catch (err) {
              const result = handleError(err)
              this.errors = result.errors || result.message
            }
        }
        await this.fetchUsers()
        await this.findUserPermissionData(this.selectedUserId)
    },
  },
})
