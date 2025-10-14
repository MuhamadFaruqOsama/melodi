import type { AxiosError } from 'axios'
import Axios from 'axios'

import { API_BASE_URL, KEY_ACCESS_TOKEN } from '@/constants/app'

import { InternalServerError, Unauthorized } from './exception'

const axios = Axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json',
  },
})

axios.interceptors.request.use((config) => {
  const token = localStorage.getItem(KEY_ACCESS_TOKEN)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

axios.interceptors.response.use(
  response => response,
  async (error: AxiosError | Error) => {
    // TODO: handle server error message
    const code = Axios.isAxiosError(error) ? error.response?.status : undefined
    if (code === 401) {
      return Promise.reject(new Unauthorized())
    }

    if (code === 500) {
      return Promise.reject(new InternalServerError())
    }

    return Promise.reject(error)
  },
)

export default axios
