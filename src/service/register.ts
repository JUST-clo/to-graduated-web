import request from '@/utils/request.ts'

export const getTelephoneCodeService = (telephone: string) => {
  return request.get('/user/register/getCaptcha/' + telephone)
}

export const registerService = (data: LoginData) => {
  return request.post('/user/register', data)
}
