/**
 * Handle successful API responses
 */
export function handleSuccess(response) {
    const statusCode = response?.status || 200
    const data = response?.data || {}


  return {
    status: true,
    statusCode,
    message: data.message || 'Success',
    data
  }
}

/**
 * Handle failed API responses
 */
export function handleError(error) {
  let message = 'Unexpected error occurred.'
  let errors = null
  let status = 500

  if (error.response) {
    const { status: statusCode, data } = error.response
    status = statusCode

    if (data?.errors || data?.messages || statusCode === 400) {
      errors = data.data || data.message
      message = data.message || 'Validation failed.'
    } else if (data?.message) {
      message = data.message
    } else {
      switch (statusCode) {
        //case 400: message = 'Bad request.'; break
        case 401: message = 'Unauthorized. Please log in again.'; break
        case 403: message = 'Forbidden: You don’t have permission.'; break
        case 404: message = 'Resource not found.'; break
        case 422: message = 'Validation failed.'; break
        default: message = 'Server error.'
      }
    }
  } else if (error.request) {
    message = 'Server not responding. Please check your connection.'
  } else {
    message = error.message || 'Unexpected error occurred.'
  }

  console.error('API Error:', message)

  return {
    status: false,
    statusCode: status,
    message,
    errors
  }
}
