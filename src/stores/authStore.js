import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { handleSuccess, handleError } from '@/helpers/response'
import api from '../api.js'
import router from '@/router' 

export const useAuthStore = defineStore('auth', () => {
  
  const user = ref(null)
  const errors = ref({})
  const success = ref('')
  const permission = ref('')
  const isLoading = ref(false)
  const status = ref(false)
  const user_status = ref(localStorage.getItem('user_status') || '');
  const token = ref(localStorage.getItem('token') || '');
  const permissions = ref(JSON.parse(localStorage.getItem('permissions')) || [])

  const registerUser = async (registerData) => {
    errors.value = ''
    success.value = ''
    isLoading.value = true
    console.log('user input data', registerData)
    try {
      const response = await api.post('/userRegister', registerData)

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
      console.log('this is register:', result)
      if (result.errors) {
        errors.value = result.errors
      }
      else if (typeof result.message === 'string') {
        errors.value = result.message
      }
      else {
        errors.value = 'Something went wrong.'
      }
    } finally {
      isLoading.value = false
    }
  }

  const loginUser = async (loginData) => {
    errors.value = ''
    success.value = ''
    try{
      const response = await api.post('/userLogin', loginData)
      console.log('result: ', response)
      const result = handleSuccess(response)
      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        if(Array.isArray(result.data)){
          user.value = result.data.user
          permissions.value = (response.data.permissions || []).map(p => p.slug)
          token.value = result.data.token
          user_status.value = result.data.user.status
        }
        else{
          user.value = result.data.data.user
          permissions.value = (response.data.data.permissions || []).map(p => p.slug)
          token.value = result.data.data.token 
          user_status.value = result.data.data.user.status
        }
        localStorage.setItem('user_status', user.value.status)
        localStorage.setItem('token', token.value)
        localStorage.setItem('permissions', JSON.stringify(permissions.value))
        success.value = 'Login successful!';
        token.value = localStorage.getItem('token')
        user_status.value = localStorage.getItem('user_status')
        permission.value = JSON.parse(localStorage.getItem('permissions'))

        
        // if (user_status.value === '1') {
        //   console.log('after login status: ', user_status.value)
        //   //router.push('/user/change-password')
        // } 
        // else {
          router.push('/dashboard').then(() => {
            window.location.reload()
          })
        //}
      }
      else {
        errors.value = 'Login failed.'
      }
    }
    catch(err){
      const result = handleError(err)
      if (result.errors) {
        errors.value = result.errors
      }
      else if (typeof result.message === 'string') {
        errors.value = result.message
      }
      else {
        errors.value = 'Something went wrong.'
      }
    }
  }

  const hasPermission = (permissionSlug) => {
    if (!Array.isArray(permissions.value)) return false;
    return permissions.value.includes(permissionSlug);
  };
  
  const logout = () => {
    user.value = null
    token.value = ''
    permissions.value = []
    user_status.value = ''

    localStorage.removeItem('token')
    localStorage.removeItem('permissions')
    localStorage.removeItem('user')
    localStorage.removeItem('user_status')

    setTimeout(() => router.push('/login'), 200);
  }

  const changePassword = async (payload) => {
    isLoading.value = true
    success.value = ''
    errors.value = null
    try {
      const response = await api.put('/user/change-password', payload)
      const result = handleSuccess(response)

      if (result.status && (result.statusCode === 200 || result.statusCode === 201)) {
        success.value = result.message || 'Password updated successfully!'
        if(Array.isArray(result.data)){
          status.value = result.data.user
        }
        else{
          status.value = result.data.data.user
        }
        if(status.value){
          user_status.value = 1
          localStorage.setItem('user_status', 1)
          setTimeout(() => router.push('/dashboard'), 1000);
        }
      }
    } catch (err) {
      const result = handleError(err)
        errors.value = result.errors || result.message 
    } finally {
      isLoading.value = false
    }
  }


  return {
    user,
    errors,
    success,
    token,
    isLoading,
    registerUser,
    loginUser,
    logout,
    permissions,
    hasPermission,
    changePassword,
    user_status
  }

})


