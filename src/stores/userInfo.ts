import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserInfoStore = defineStore('userInfo', () => {
  const userInfo = ref()

  const setUserInfo = (newUserInfo: UserInfo) => {
    userInfo.value = newUserInfo
  }

  const removeUserInfo = () => {
    userInfo.value = ''
  }

  return {
    userInfo,
    setUserInfo,
    removeUserInfo,
  }
})
