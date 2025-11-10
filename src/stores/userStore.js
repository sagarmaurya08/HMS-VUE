import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api'
import { handleSuccess, handleError } from '@/helpers/response'

export const useUserStore = defineStore('userStore', () => {
  const user = ref(null)
  const users = ref({})
  const errors = ref(null)
  const modalErrors = ref(null)
  const success = ref('')
  const isLoading = ref(false)
  const addModalVisible = ref(false)

  // Fetch current user profile
  const fetchProfile = async () => {
    isLoading.value = true
    errors.value = ''
    try {
      const response = await api.get('/user/profile')
      const result = handleSuccess(response)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
            user.value = result.data.user
        }
        else{
            user.value = result.data.data.user
        }
      }
    } catch (err) {
      const result = handleError(err)
      errors.value = result.errors || result.message 
    } finally {
      isLoading.value = false
    }
  }

  // Update user profile
  const updateProfile = async (payload) => {
    //isLoading.value = true
    errors.value = {}
    success.value = ''
    try {
      const response = await api.put('/user/profile/update', payload)
      const result = handleSuccess(response)

      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
            user.value = result.data.user
        }
        else{
            user.value = result.data.data.user
        }
        success.value = 'Profile updated successfully!'
      }
    } catch (err) {
      const result = handleError(err)
      errors.value = result.errors || result.message 
    } finally {
      isLoading.value = false
    }
  }
 
  const loadUsers = async () => {
    //isLoading.value = true
    try {
      const res = await api.get('/users')
      const result = handleSuccess(res)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.user)){
            users.value = result.data.users || []
        }
        else{
            users.value = result.data.data.users || []
        }
      }
    } catch (err) {
      const result = handleError(err)
      errors.value = result.errors || result.message
    } finally {
      isLoading.value = false
    }
  }

  const openAddModal = () => { addModalVisible.value = true }
  const closeAddModal = () => { addModalVisible.value = false; modalErrors.value = {}; }

  const createUser = async (form) => {
    try {
      form.status = 0
      const res = await api.post('/users', form)
      const result = handleSuccess(res)
      if (result.status) {
        await loadUsers()
        closeAddModal()
      }
    } catch (err) {
      const result = handleError(err)
      modalErrors.value = result.errors || result.message
    }
  }

  return { 
    user, 
    users,
    errors, 
    modalErrors,
    success, 
    isLoading, 
    fetchProfile, 
    updateProfile,
    loadUsers,
    createUser,
    openAddModal,
    closeAddModal,
    addModalVisible,
  }
})
