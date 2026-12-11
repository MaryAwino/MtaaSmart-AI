
import axios from 'axios'

// Create one shared Axios client for all MtaaSmart backend requests.
// This keeps the backend address and request configuration consistent.
const api = axios.create({
  baseURL: 'http://127.0.0.1:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach the logged-in user's access token to protected API requests.
// The backend uses this JWT to identify and authorize the user.
api.interceptors.request.use((config) => {
  const accessToken = sessionStorage.getItem('accessToken')

    // Attach the JWT access token to protected API requests.
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  // Allow the browser to set the correct multipart content type
  // and boundary when uploading images using FormData.
  if (
    typeof FormData !== 'undefined' &&
    config.data instanceof FormData
  ) {
    config.headers['Content-Type'] = undefined
  }

  return config
})

export default api
