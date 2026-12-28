import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000',
  timeout: 30_000,
  headers: { Accept: 'application/json' },
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isCancel(error)) return Promise.reject(error)
    const message =
      error.response?.data?.message ||
      error.response?.data?.title ||
      error.message ||
      'Unable to connect to the recruitment API.'
    return Promise.reject(new Error(message))
  },
)
