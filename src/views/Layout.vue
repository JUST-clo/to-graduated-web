<template>
  <div class="layout-container">
    <!-- 顶部导航栏 -->
    <div class="top-navbar">
      <div class="logo">PIXEL ADMIN</div>
      <div class="nav-items">
        <span class="nav-item" @click="goTo('/dashboard')">首页</span>
        <span class="nav-item" @click="goTo('/users')">用户</span>
        <span class="nav-item" @click="goTo('/settings')">设置</span>
      </div>
      <div class="user-info">
        <span>管理员</span>
      </div>
    </div>

    <!-- 侧边栏 -->
    <div class="sidebar" :class="{ collapsed: isSidebarCollapsed }">
      <div class="toggle-btn" @click="toggleSidebar">
        <span v-if="isSidebarCollapsed">▶</span>
        <span v-else>◀</span>
      </div>

      <div class="sidebar-content">
        <div
          v-for="item in menuItems"
          :key="item.path"
          class="menu-item pixel-button"
          :class="{ active: isActive(item.path) }"
          @click="goTo(item.path)"
        >
          <span class="pixel-icon">{{ item.icon }}</span>
          <span v-if="!isSidebarCollapsed" class="menu-text">{{ item.name }}</span>
        </div>
      </div>
    </div>

    <!-- 主内容区域 -->
    <div class="main-content" :class="{ collapsed: isSidebarCollapsed }">
      <router-view></router-view>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, computed } from 'vue'
import { useRouter, useRoute } from 'vue-router'

export default defineComponent({
  name: 'AppLayout',
  setup() {
    const router = useRouter()
    const route = useRoute()
    const isSidebarCollapsed = ref(false)

    // 动态菜单项，可以从路由配置中获取
    const menuItems = computed(() => [
      { path: '/dashboard', name: '仪表盘', icon: '🏠' },
      { path: '/school', name: '校园论坛', icon: '👥' },
      { path: '/tools', name: '校园工具', icon: '📦' },
      { path: '/message', name: '信息共享', icon: '📝' },
      { path: '/user', name: '个人中心', icon: '⚙️' },
    ])

    const toggleSidebar = () => {
      isSidebarCollapsed.value = !isSidebarCollapsed.value
    }

    const goTo = (path: string) => {
      router.push(path)
    }

    // 添加判断当前路由是否激活的方法
    const isActive = (path: string) => {
      return route.path === path
    }

    return {
      isSidebarCollapsed,
      toggleSidebar,
      goTo,
      menuItems,
      isActive,
    }
  },
})
</script>

<style lang="scss" scoped>
.layout-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

.top-navbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #ff6b6b;
  color: white;
  padding: 15px 20px;
  border: 4px solid #000;
  box-shadow: 4px 4px 0 #000;
  z-index: 100;
  font-family: 'Courier New', monospace;
  // 添加固定定位相关样式
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  width: 100%;

  .logo {
    font-size: 24px;
    font-weight: bold;
    letter-spacing: 2px;
  }

  .nav-items {
    display: flex;
    gap: 20px;

    .nav-item {
      cursor: pointer;
      padding: 8px 12px;
      border: 2px solid #000;
      background-color: #ffd166;
      color: #000;
      font-weight: bold;
      transition: all 0.2s;

      &:hover {
        background-color: #06d6a0;
        transform: translate(2px, 2px);
        box-shadow: 2px 2px 0 #000;
      }
    }
  }

  .user-info {
    background-color: #118ab2;
    padding: 8px 15px;
    border: 2px solid #000;
    box-shadow: 2px 2px 0 #000;
  }
}

.sidebar {
  position: fixed;
  top: 70px;
  left: 0;
  width: 220px;
  height: calc(100vh - 70px);
  background-color: #073b4c;
  border-right: 4px solid #000;
  transition: all 0.3s ease;
  z-index: 99;
  font-family: 'Courier New', monospace;

  &.collapsed {
    width: 70px;

    .menu-text {
      display: none;
    }
  }

  .toggle-btn {
    position: absolute;
    top: 10px;
    right: -20px;
    width: 40px;
    height: 40px;
    background-color: #ef476f;
    border: 3px solid #000;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    box-shadow: 3px 3px 0 #000;
    font-weight: bold;
    color: white;

    &:hover {
      background-color: #ffd166;
      color: #000;
    }
  }

  .sidebar-content {
    padding: 20px 0;

    .menu-item {
      display: flex;
      align-items: center;
      padding: 15px 20px;
      margin: 10px;
      cursor: pointer;
      border: 2px solid #000;
      background-color: #06d6a0;
      box-shadow: 3px 3px 0 #000;
      transition: all 0.2s;

      &:hover {
        background-color: #ffd166;
        transform: translate(3px, 3px);
        box-shadow: 0 0 0 #000;
      }

      // 添加活跃状态样式
      &.active {
        background-color: #ffd166;
        transform: translate(3px, 3px);
        box-shadow: 0 0 0 #000;
      }

      .pixel-icon {
        font-size: 20px;
        margin-right: 15px;
      }

      .menu-text {
        font-weight: bold;
        color: #000;
        font-size: 16px;
      }
    }
  }
}

.main-content {
  flex: 1;
  // 修改margin-top以适应固定导航栏
  margin-top: 70px;
  margin-left: 220px;
  padding: 20px;
  transition: margin-left 0.3s ease;
  background-color: #f8f9fa;

  &.collapsed {
    margin-left: 70px;
  }
}

.pixel-button {
  &:active {
    transform: translate(4px, 4px);
    box-shadow: 0 0 0 #000;
  }
}

// 像素风格通用样式
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'Courier New', monospace;
}
</style>
