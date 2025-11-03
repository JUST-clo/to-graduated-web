import request from '@/utils/request.ts'

export const loginService = (data: LoginData) => {
  return request.post('/user/login', data)
}
