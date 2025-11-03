import request from '@/utils/request.ts'

export const getUserInfoService = () => {
  return request.get('/user/info')
}

export const uploadAvatarService = (file: File) => {
  const formData = new FormData()
  formData.append('file', file)
  return request.post('/user/avatar', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}