import { defineStore } from 'pinia'
import { handleSuccess, handleError } from '@/helpers/response'
import api from '../api.js'

export const useUserRoleStore = defineStore('userRoleStore', {
  state: () => ({
    users: [],
    roles: [],
    assignedRoles: [],
    selectedUserId: null,
    selectedUserRoles: null,
    selectedUserName: '',
    isLoading: false,
    errors: '',
  }),

  actions: {
    async fetchUsers() {
      //this.isLoading = true
      try { 
        const response = await api.get('/userRoles')
        const result = handleSuccess(response)
        if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
          if(Array.isArray(result.data)){
            this.users = result.data.users || []
            this.roles = result.data.roles || []
          }
          else{
            this.roles = result.data.data.roles || []
            this.users = result.data.data.users || []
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

    async findUserRoleData(userId) {

      this.selectedUserRoles = userId
      try {
          const response = await api.get(`/users/${userId}/roles`)
          console.log('resultssAA: ', response)
          const result = handleSuccess(response)
          if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
            if(Array.isArray(result.data)){
              this.selectedUserName = result.data.selectedRole
              this.assignedRoles = result.data.roles.map(r => r.id)
            }
            else{
              this.selectedUserName = result.data.data.selectedRole
              this.assignedRoles = result.data.data.roles.map(r => r.id)
            }
          }
      } catch (err) {
          const result = handleError(err)
          this.errors = result.errors || result.message 
      }
    },

    async toggleRole(roleId) {
        if (!this.selectedUserRoles) return

        //console.log('assignedRoles.value', this.assignedRoles)
        const hasRoles = this.assignedRoles.includes(roleId)
        console.log('has role:', hasRoles)

       
        if (hasRoles) {
          try {
               // remove
            const aa = await api.delete(`/users/roles/${this.selectedUserRoles}/${roleId}`)
            console.log('role remove function run', aa)
          }
          catch(err){
            const result = handleError(err)
            this.errors = result.errors || result.message
          }
        } else {
          try{
            // add
            const ab = await api.post(`/users/${this.selectedUserRoles}/roles/add`, {
                role_id: roleId,
            })
            console.log('role add function run', ab)
          }
          catch(err){
            const result = handleError(err)
            this.errors = result.errors || result.message
          }
        }

        await this.findUserRoleData(this.selectedUserRoles)
        await this.fetchUsers()
    }
  }
})
