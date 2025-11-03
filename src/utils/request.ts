import { useTokenStore } from '@/stores/token.js'
import axios, {
  type AxiosInstance,
  type InternalAxiosRequestConfig,
  type AxiosResponse,
} from 'axios'
import { ElMessage } from 'element-plus'
import router from '@/router'

const baseURL = '/api'
const instance: AxiosInstance = axios.create({ baseURL })

export interface ApiResponse<T = unknown> {
  code: number
  message: string
  data: T
}

instance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const tokenStore = useTokenStore()
    if (tokenStore.token) {
      config.headers.Authorization = 'Bearer ' + tokenStore.token
    }
    return config
  },
  (err) => {
    if (err.response?.status === 401) {
      router.push('/login').then(() => {
        ElMessage.error('登录已过期')
      })
    } else {
      ElMessage.error('服务异常')
    }
    return Promise.reject(err)
  },
)

// 添加响应拦截器
instance.interceptors.response.use(
  // 修复类型问题，直接返回处理后的数据而不是包装成 Promise
  (response) => {
    if (response.data.code === 0) {
      return response
    }
    ElMessage.error(response.data.message ?? '服务异常')
    return Promise.reject(response.data)
  },
  (err) => {
    if (err.response?.status === 401) {
      ElMessage.error('登录已过期')
      router.push('/login')
    } else {
      ElMessage.error('服务异常')
    }
    return Promise.reject(err) // 异步的状态转化成失败的状态
  },
)

export default instance
