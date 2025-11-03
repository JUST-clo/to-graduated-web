<template>
  <div class="home-container">
    <!-- 顶部导航栏 -->
    <header class="header">
      <div class="logo">
        <h1>学生资源平台</h1>
      </div>
      <nav class="nav-menu">
        <el-menu mode="horizontal" :router="true" class="menu-items">
          <el-menu-item index="/">首页</el-menu-item>
          <el-menu-item index="/forum">论坛</el-menu-item>
          <el-menu-item index="/resources">资料查询</el-menu-item>
          <el-menu-item index="/about">关于我们</el-menu-item>
        </el-menu>
      </nav>
      <div class="auth-buttons">
        <el-button type="text" @click="showRegister">注册</el-button>
        <el-button type="primary" @click="showLogin">登录</el-button>
      </div>
    </header>

    <!-- 主要内容区域 -->
    <main class="main-content">
      <!-- 网站介绍区域 -->
      <section class="intro-section">
        <el-row :gutter="20">
          <el-col :span="12">
            <div class="intro-text">
              <h2>欢迎来到学生资源平台</h2>
              <p>这是一个专为学生设计的综合性平台，提供论坛交流和资料查询功能。</p>
              <p>在这里，你可以：</p>
              <ul>
                <li>与其他学生交流学习经验</li>
                <li>查询各类学习资料和参考文献</li>
                <li>分享你的知识和见解</li>
                <li>获取最新的学习资源和信息</li>
              </ul>
              <el-button type="primary" size="large" @click="showLogin">立即加入</el-button>
            </div>
          </el-col>
          <el-col :span="12">
            <div class="intro-image">
              <img src="https://via.placeholder.com/600x400" alt="学生资源平台" />
            </div>
          </el-col>
        </el-row>
      </section>

      <!-- 功能展示区域 -->
      <section class="features-section">
        <h2 class="section-title">我们的功能</h2>
        <el-row :gutter="20">
          <el-col :span="8">
            <el-card class="feature-card">
              <template #header>
                <div class="card-header">
                  <i class="el-icon-chat-dot-round"></i>
                  <span>论坛交流</span>
                </div>
              </template>
              <div class="card-content">
                <p>在我们的论坛中，你可以与其他学生交流学习经验，讨论学术问题，分享知识和见解。</p>
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="feature-card">
              <template #header>
                <div class="card-header">
                  <i class="el-icon-search"></i>
                  <span>资料查询</span>
                </div>
              </template>
              <div class="card-content">
                <p>我们提供丰富的学习资料和参考文献，你可以快速查询并下载所需的资源。</p>
              </div>
            </el-card>
          </el-col>
          <el-col :span="8">
            <el-card class="feature-card">
              <template #header>
                <div class="card-header">
                  <i class="el-icon-user"></i>
                  <span>个人中心</span>
                </div>
              </template>
              <div class="card-content">
                <p>
                  在个人中心，你可以管理你的个人信息，查看你的收藏和历史记录，跟踪你的学习进度。
                </p>
              </div>
            </el-card>
          </el-col>
        </el-row>
      </section>
    </main>

    <!-- 登录对话框 -->
    <el-dialog v-model="loginVisible" title="登录" width="400px">
      <el-form :model="loginForm" label-width="80px">
        <el-tabs v-model="loginType">
          <el-tab-pane label="密码登录" name="password">
            <el-form-item label="手机号">
              <el-input v-model="loginForm.telephone" placeholder="请输入手机号"></el-input>
            </el-form-item>
            <el-form-item label="密码">
              <el-input
                v-model="loginForm.password"
                type="password"
                placeholder="请输入密码"
              ></el-input>
            </el-form-item>
          </el-tab-pane>
          <el-tab-pane label="验证码登录" name="code">
            <el-form-item label="手机号">
              <el-input v-model="loginForm.telephone" placeholder="请输入手机号"></el-input>
            </el-form-item>
            <el-form-item label="验证码">
              <div class="code-input">
                <el-input v-model="loginForm.captcha" placeholder="请输入验证码"></el-input>
                <el-button type="primary" :disabled="codeButtonDisabled" @click="getCode">
                  {{ codeButtonText }}
                </el-button>
              </div>
            </el-form-item>
          </el-tab-pane>
        </el-tabs>
        <div class="form-footer">
          <el-button type="primary" @click="handleLogin">登录</el-button>
        </div>
        <div class="third-party-login">
          <p>第三方账号登录：</p>
          <div class="login-icons">
            <i class="login-icon wechat" title="微信登录"></i>
            <i class="login-icon qq" title="QQ登录"></i>
            <i class="login-icon github" title="GitHub登录"></i>
          </div>
        </div>
      </el-form>
    </el-dialog>

    <!-- 注册对话框 -->
    <el-dialog v-model="registerVisible" title="注册" width="400px">
      <el-form :model="registerForm" label-width="80px">
        <el-form-item label="手机号">
          <el-input v-model="registerForm.telephone" placeholder="请输入手机号"></el-input>
        </el-form-item>
        <el-form-item label="验证码">
          <div class="code-input">
            <el-input v-model="registerForm.captcha" placeholder="请输入验证码"></el-input>
            <el-button type="primary" :disabled="regCodeButtonDisabled" @click="getRegCode">
              {{ regCodeButtonText }}
            </el-button>
          </div>
        </el-form-item>
        <el-form-item label="密码">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请设置密码"
          ></el-input>
        </el-form-item>
        <div class="form-footer">
          <el-button type="primary" @click="handleRegister">注册</el-button>
        </div>
        <div class="third-party-login">
          <p>第三方账号注册：</p>
          <div class="login-icons">
            <i class="login-icon wechat" title="微信注册"></i>
            <i class="login-icon qq" title="QQ注册"></i>
            <i class="login-icon github" title="GitHub注册"></i>
          </div>
        </div>
      </el-form>
    </el-dialog>

    <!-- 页脚 -->
    <footer class="footer">
      <p>&copy; 2023 学生资源平台 - 版权所有</p>
    </footer>
  </div>
</template>

<script lang="ts">
import { ElMessage } from 'element-plus'
import { loginService } from '@/service/login.ts'
import { getTelephoneCodeService, registerService } from '@/service/register.ts'
import type { ApiResponse } from '@/utils/request.ts'
import type { AxiosResponse } from 'axios'
import router from '@/router'
import { useUserInfoStore } from '@/stores/userInfo.ts'
import { useTokenStore } from '@/stores/token.ts'

export default {
  name: 'HomePage',
  data() {
    const userInfo = useUserInfoStore()
    const token = useTokenStore()
    return {
      userInfo,
      token,
      loginVisible: false,
      loginType: 'password',
      loginForm: {
        telephone: '',
        password: '',
        captcha: '',
      },
      codeButtonDisabled: false,
      codeButtonText: '获取验证码',

      // 注册相关
      registerVisible: false,
      registerForm: {
        telephone: '',
        captcha: '',
        password: '',
      },
      regCodeButtonDisabled: false,
      regCodeButtonText: '获取验证码',
    }
  },
  methods: {
    // 显示登录对话框
    showLogin() {
      this.loginVisible = true
    },

    // 显示注册对话框
    showRegister() {
      this.registerVisible = true
    },

    // 获取登录验证码
    getCode() {
      if (!this.loginForm.telephone) {
        ElMessage.error('请输入手机号')
        return
      }

      this.codeButtonDisabled = true
      let countdown = 60

      const timer = setInterval(() => {
        countdown--
        this.codeButtonText = `${countdown}秒后重新获取`

        if (countdown <= 0) {
          clearInterval(timer)
          this.codeButtonDisabled = false
          this.codeButtonText = '获取验证码'
        }
      }, 1000)

      // 这里应该调用获取验证码的API
      ElMessage.success('验证码已发送')
    },

    // 获取注册验证码
    getRegCode() {
      if (!this.registerForm.telephone) {
        ElMessage.error('请输入手机号')
        return
      }
      this.regCodeButtonDisabled = true
      let countdown = 60
      const timer = setInterval(() => {
        countdown--
        this.regCodeButtonText = `${countdown}秒后重新获取`
        if (countdown <= 0) {
          clearInterval(timer)
          this.regCodeButtonDisabled = false
          this.regCodeButtonText = '获取验证码'
        }
      }, 1000)
      getTelephoneCodeService(this.registerForm.telephone).then(
        (result: AxiosResponse<ApiResponse>) => {
          if (result.data.code === 0) {
            ElMessage.success('验证码已发送')
          } else {
            ElMessage.error(result.data.message)
          }
        },
      )
    },

    // 处理登录
    handleLogin() {
      if (!this.loginForm.telephone) {
        ElMessage.error('请输入手机号')
        return
      }
      if (this.loginType === 'password' && !this.loginForm.password) {
        ElMessage.error('请输入密码')
        return
      }
      if (this.loginType === 'code' && !this.loginForm.captcha) {
        ElMessage.error('请输入验证码')
        return
      }
      loginService(this.loginForm).then((response: AxiosResponse<ApiResponse<string>>) => {
        const result = response.data
        if (result.code === 0) {
          console.log(result.data)
          ElMessage.success('登录成功')
          this.loginVisible = false
           router.push('/layout')
          this.token.setToken(result.data)
          const info = {
            id: '',
            telephone: this.loginForm.telephone,
            openid: '',
            email: '',
          }
          this.userInfo.setUserInfo(info)
        }
      })
    },

    // 处理注册
    handleRegister() {
      if (!this.registerForm.telephone) {
        ElMessage.error('请输入手机号')
        return
      }
      if (!this.registerForm.captcha) {
        ElMessage.error('请输入验证码')
        return
      }
      if (!this.registerForm.password) {
        ElMessage.error('请设置密码')
        return
      }
      registerService(this.registerForm).then((response: AxiosResponse<ApiResponse>) => {
        const result = response.data
        if (result.code === 0) {
          ElMessage.success('注册成功')
          this.registerVisible = false
          this.showLogin()
        }
      })
    },
  },
}
</script>

<style lang="scss" scoped>
.home-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  height: 60px;
  background-color: #fff;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 100;

  .logo {
    h1 {
      margin: 0;
      font-size: 24px;
      color: #409eff;
    }
  }

  .nav-menu {
    flex: 1;
    display: flex;
    justify-content: center;

    .menu-items {
      border-bottom: none;
    }
  }

  .auth-buttons {
    display: flex;
    gap: 10px;
  }
}

.main-content {
  flex: 1;
  padding: 20px;
}

.intro-section {
  margin-bottom: 40px;
  padding: 40px 0;

  .intro-text {
    h2 {
      font-size: 32px;
      margin-bottom: 20px;
      color: #303133;
    }

    p {
      font-size: 16px;
      line-height: 1.6;
      margin-bottom: 15px;
      color: #606266;
    }

    ul {
      margin-bottom: 20px;
      padding-left: 20px;

      li {
        margin-bottom: 10px;
        color: #606266;
      }
    }
  }

  .intro-image {
    display: flex;
    justify-content: center;
    align-items: center;

    img {
      max-width: 100%;
      border-radius: 8px;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }
  }
}

.features-section {
  padding: 40px 0;

  .section-title {
    text-align: center;
    font-size: 28px;
    margin-bottom: 30px;
    color: #303133;
  }

  .feature-card {
    height: 100%;
    transition: transform 0.3s;

    &:hover {
      transform: translateY(-5px);
    }

    .card-header {
      display: flex;
      align-items: center;
      font-size: 18px;
      font-weight: bold;

      i {
        margin-right: 10px;
        font-size: 24px;
        color: #409eff;
      }
    }

    .card-content {
      padding: 10px 0;

      p {
        color: #606266;
        line-height: 1.6;
      }
    }
  }
}

.footer {
  background-color: #f5f7fa;
  padding: 20px;
  text-align: center;
  color: #909399;
}

.code-input {
  display: flex;
  gap: 10px;
}

.form-footer {
  margin-top: 20px;
  text-align: center;
}

.third-party-login {
  margin-top: 20px;
  text-align: center;

  p {
    color: #909399;
    margin-bottom: 10px;
  }

  .login-icons {
    display: flex;
    justify-content: center;
    gap: 20px;

    .login-icon {
      width: 40px;
      height: 40px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
      cursor: pointer;
      transition: transform 0.3s;

      &:hover {
        transform: scale(1.1);
      }

      &.wechat {
        background-color: #07c160;
      }

      &.qq {
        background-color: #12b7f5;
      }

      &.github {
        background-color: #24292e;
      }
    }
  }
}
</style>
