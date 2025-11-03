import request from '@/utils/request.ts'

export const getMenuListService = ()=>{
  return request.get('/menu/list')
}
