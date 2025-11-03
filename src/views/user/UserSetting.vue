<template>
  <div class="user-setting-container">
    <!-- 用户信息展示区域 -->
    <div class="user-profile-section pixel-card">
      <div class="profile-header">
        <img
          :src="userInfo.avatar || 'https://i.pravatar.cc/150?img=1'"
          alt="用户头像"
          class="user-avatar pixel-avatar"
        />
        <div class="user-info">
          <h3 class="username">{{ userInfo.username || '未设置用户名' }}</h3>
          <p class="school-info">{{ userInfo.schoolName || '未设置学校' }}</p>
          <p class="user-level">Lv.{{ userLevel }} {{ userLevelTitle }}</p>
        </div>
      </div>
      <div class="profile-stats">
        <div class="stat-item">
          <span class="stat-value">42</span>
          <span class="stat-label">发帖</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">128</span>
          <span class="stat-label">获赞</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">18</span>
          <span class="stat-label">收藏</span>
        </div>
      </div>
    </div>

    <!-- 用户设置表单区域 -->
    <div class="user-settings-section pixel-card">
      <h2 class="section-title">个人信息设置</h2>

      <el-form :model="userForm" label-width="100px" class="pixel-form">
        <el-form-item label="头像">
          <div class="avatar-uploader">
            <img
              :src="previewImage || userForm.avatar || 'https://i.pravatar.cc/150?img=1'"
              class="avatar-preview pixel-avatar"
            />
            <input
              type="file"
              ref="fileInput"
              accept="image/*"
              style="display: none"
              @change="handleFileChange"
            />
            <el-button class="pixel-button upload-btn" @click="triggerFileInput"
              >选择图片</el-button
            >
            <el-button
              v-if="selectedFile"
              class="pixel-button upload-confirm-btn"
              @click="uploadAvatar"
              >上传头像</el-button
            >
          </div>
        </el-form-item>

        <el-form-item label="用户名">
          <el-input v-model="userForm.username" class="pixel-input" />
        </el-form-item>

        <el-form-item label="学校">
          <el-input v-model="userForm.schoolName" class="pixel-input" />
        </el-form-item>

        <el-form-item label="电话">
          <el-input v-model="userForm.telephone" class="pixel-input" disabled />
        </el-form-item>

        <el-form-item label="邮箱">
          <el-input v-model="userForm.email" class="pixel-input" />
        </el-form-item>

        <el-form-item label="性别">
          <el-radio-group v-model="userForm.gender" class="pixel-radio">
            <el-radio :label="1">男</el-radio>
            <el-radio :label="2">女</el-radio>
            <el-radio :label="0">保密</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="生日">
          <el-date-picker
            v-model="userForm.birthday"
            type="date"
            placeholder="选择日期"
            class="pixel-date-picker"
          />
        </el-form-item>

        <el-form-item label="个人简介">
          <el-input
            v-model="userForm.introduction"
            type="textarea"
            :rows="4"
            class="pixel-textarea"
          />
        </el-form-item>

        <el-form-item>
          <el-button type="primary" class="pixel-button save-btn" @click="saveUserInfo"
            >保存设置</el-button
          >
          <el-button class="pixel-button cancel-btn" @click="resetForm">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getUserInfoService, uploadAvatarService } from '@/service/user'
import type { AxiosResponse } from 'axios'
import type { ApiResponse } from '@/utils/request.ts'

export default defineComponent({
  name: 'UserSetting',
  data() {
    return {
      userInfo: {
        id: '' as number | string,
        telephone: '',
        username: '',
        email: '',
        avatar: '',
        schoolName: '',
        gender: 0,
        birthday: '',
        introduction: '',
      } as UserInfoDetail,
      userForm: {
        id: '' as number | string,
        telephone: '',
        username: '',
        email: '',
        avatar: '',
        schoolName: '',
        gender: 0,
        birthday: '',
        introduction: '',
      } as UserInfoDetail,
      userLevel: 5,
      userLevelTitle: '校园达人',
      selectedFile: null as File | null,
      previewImage: '',
      uploading: false,
    }
  },
  mounted() {
    this.loadUserInfo()
  },
  methods: {
    loadUserInfo() {
      getUserInfoService()
        .then((response: AxiosResponse<ApiResponse<UserInfoDetail>>) => {
          const result = response.data
          this.userInfo = result.data as UserInfoDetail
          // 复制用户信息到表单
          this.userForm = JSON.parse(JSON.stringify(this.userInfo))
          console.log(this.userInfo)
        })
        .catch((error) => {
          console.error('获取用户信息失败:', error)
          ElMessage.error('获取用户信息失败')
        })
    },
    saveUserInfo() {
      // 这里应该调用更新用户信息的API
      // 由于目前没有实现该API，我们模拟一个成功的响应
      setTimeout(() => {
        this.userInfo = JSON.parse(JSON.stringify(this.userForm))
        ElMessage.success('保存成功')
      }, 500)
    },
    resetForm() {
      this.userForm = JSON.parse(JSON.stringify(this.userInfo))
      ElMessage.info('已重置')
    },
    triggerFileInput() {
      // 触发文件选择框点击
      const fileInput = this.$refs.fileInput as HTMLInputElement
      fileInput.click()
    },
    handleFileChange(event: Event) {
      const input = event.target as HTMLInputElement
      if (input.files && input.files.length > 0) {
        this.selectedFile = input.files[0]

        // 创建预览图
        const reader = new FileReader()
        reader.onload = (e) => {
          this.previewImage = e.target?.result as string
        }
        reader.readAsDataURL(this.selectedFile)
      }
    },
    uploadAvatar() {
      console.log(typeof this.selectedFile)
      if (!this.selectedFile) {
        ElMessage.warning('请先选择图片')
        return
      }
      this.uploading = true

      // 调用上传服务
      uploadAvatarService(this.selectedFile)
        .then((response: AxiosResponse<ApiResponse>) => {
          const result = response.data
          if (result.code === 0) {
            // 更新用户头像
            this.userForm.avatar = result.data
            this.userInfo.avatar = result.data

            ElMessage.success('头像上传成功')

            // 清除选择的文件
            this.selectedFile = null
          } else {
            ElMessage.error(result.message || '上传失败')
          }
        })
        .catch((error) => {
          console.error('上传头像失败:', error)
          ElMessage.error('上传头像失败')
        })
        .finally(() => {
          this.uploading = false
        })
    },
  },
})
</script>

<style lang="scss" scoped>
.user-setting-container {
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 20px;
  font-family: 'Courier New', monospace;
  background-color: #f0f0f0;
  min-height: 100vh;

  // 像素风格通用样式
  .pixel-card {
    background-color: #fff;
    border: 4px solid #000;
    box-shadow: 4px 4px 0 #000;
    padding: 15px;
    transition: all 0.2s;

    &:hover {
      transform: translate(2px, 2px);
      box-shadow: 2px 2px 0 #000;
    }
  }

  .pixel-avatar {
    image-rendering: pixelated;
    border: 2px solid #000;
  }

  .pixel-button {
    background-color: #06d6a0;
    border: 2px solid #000;
    padding: 8px 15px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.2s;

    &:hover {
      background-color: #ffd166;
    }

    &:active {
      transform: translate(2px, 2px);
      box-shadow: none;
    }
  }

  .pixel-input,
  .pixel-textarea,
  .pixel-date-picker {
    border: 2px solid #000;
    font-family: 'Courier New', monospace;

    &:focus {
      outline: 2px solid #06d6a0;
    }
  }

  .pixel-radio {
    .el-radio__inner {
      border: 2px solid #000;
    }
  }

  .section-title {
    font-size: 24px;
    color: #ff6b6b;
    text-shadow: 2px 2px 0 #000;
    margin-bottom: 20px;
    text-align: center;
  }

  // 用户信息展示区域
  .user-profile-section {
    background-color: #ffd166;

    .profile-header {
      display: flex;
      align-items: center;
      margin-bottom: 20px;

      .user-avatar {
        width: 100px;
        height: 100px;
        margin-right: 20px;
      }

      .user-info {
        .username {
          font-size: 24px;
          margin: 0 0 5px 0;
        }

        .school-info,
        .user-level {
          font-size: 16px;
          margin: 5px 0;
          color: #333;
        }
      }
    }

    .profile-stats {
      display: flex;
      justify-content: space-around;
      margin-bottom: 10px;

      .stat-item {
        display: flex;
        flex-direction: column;
        align-items: center;

        .stat-value {
          font-size: 24px;
          font-weight: bold;
        }

        .stat-label {
          font-size: 14px;
          color: #666;
        }
      }
    }
  }

  // 用户设置表单区域
  .user-settings-section {
    background-color: #fff;

    .pixel-form {
      .el-form-item {
        margin-bottom: 20px;
      }

      .avatar-uploader {
        display: flex;
        align-items: center;
        gap: 20px;

        .avatar-preview {
          width: 80px;
          height: 80px;
        }

        .upload-btn {
          background-color: #118ab2;
          color: white;
        }

        .upload-confirm-btn {
          background-color: #06d6a0;
          color: white;
          margin-left: 10px;
        }
      }

      .save-btn {
        background-color: #ef476f;
        color: white;
      }

      .cancel-btn {
        background-color: #073b4c;
        color: white;
      }
    }
  }
}

// 响应式设计
@media (max-width: 768px) {
  .user-setting-container {
    padding: 10px;

    .user-profile-section {
      .profile-header {
        flex-direction: column;
        text-align: center;

        .user-avatar {
          margin-right: 0;
          margin-bottom: 15px;
        }
      }
    }

    .user-settings-section {
      .pixel-form {
        .avatar-uploader {
          flex-direction: column;
        }
      }
    }
  }
}
</style>
