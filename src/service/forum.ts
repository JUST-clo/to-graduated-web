import request from '@/utils/request.ts'

export const getForumListService = ()=>{
  return request.get('/user/forum/list')
}
