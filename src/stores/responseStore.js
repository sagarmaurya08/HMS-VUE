import { defineStore } from 'pinia'

export const useResponseStore = defineStore('responseStore', {
  state: () => ({
    lastResponse: null,
    lastError: null,
  }),

  actions: {
    /**
     * Handle successful responses (status 2xx)
     */
    handleSuccess(response) {
      this.lastResponse = response
      this.lastError = null

      const status = response.status
      const data = response.data

      switch (status) {
        case 200:
          console.info('200 OK:', data.message || 'Success')
          return data
        case 201:
          console.info('201 Created:', data.message || 'Resource created successfully.')
          return data
        default:
          console.warn('Other success code:', status, data)
          return data
      }
    },

    /**
     * Handle error responses (status 4xx, 5xx)
     */
    handleError(error) {
      this.lastError = error
      this.lastResponse = null

      let message = 'Unexpected error occurred.'

      if (error.response) {
        const { status, data } = error.response

        switch (status) {
          case 400:
            message = data.message || 'Bad request.'
            break
          case 401:
            message = data.message || 'Unauthorized. Please log in again.'
            break
          case 403:
            message = data.message || 'Forbidden: You don’t have permission.'
            break
          case 404:
            message = data.message || 'Resource not found.'
            break
          case 422:
            message = data.message || 'Validation failed.'
            break
          default:
            message = data.message || 'Server error.'
        }
      } else if (error.request) {
        message = 'Server not responding. Please check your connection.'
      } else {
        message = error.message || 'Unexpected error occurred.'
      }

      console.error('API Error:', message)
      return { error: true, message }
    },
  },
})
