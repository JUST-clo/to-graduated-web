import type { RouteRecordRaw } from 'vue-router'
import { createRouter, createWebHistory } from 'vue-router'
import type { Component } from 'vue'
import { getMenuListService } from '@/service/menu'

/**
 * 菜单项接口定义
 */
interface MenuItem {
  path: string
  component: (() => Promise<Component>) | string
  redirect?: string
  name?: string
  children?: MenuItem[]
}

/**
 * 基础路由配置
 */
const baseRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'HomePage',
    component: () => import('@/views/home/HomePage.vue'),
  },
]

/**
 * 创建路由实例
 */
const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: baseRoutes,
})

// 标记动态路由是否已加载
let isDynamicRoutesLoaded = false

/**
 * 从后端获取菜单数据
 * @returns 菜单数据列表
 */
async function fetchMenuData(): Promise<MenuItem[]> {
  try {
    const result = await getMenuListService()
    // 确保返回的是数组，如果是响应对象则提取data属性
    const menuData = result.data.data
    return Array.isArray(menuData) ? menuData : []
  } catch (error) {
    console.error('获取菜单数据失败:', error)
    return []
  }
}

/**
 * 动态导入组件
 * @param componentPath 组件路径
 * @returns 组件Promise
 */
function importComponent(componentPath: string) {
  if (componentPath.startsWith('@/')) {
    const relativePath = componentPath.replace('@/', '../')
    return import(/* @vite-ignore */ relativePath)
  }
  return import(/* @vite-ignore */ componentPath)
}

/**
 * 根据菜单数据生成路由配置
 * @param menuData 菜单数据
 * @returns 路由配置数组
 */
function generateRoutes(menuData: MenuItem[]): RouteRecordRaw[] {
  return menuData.map((item) => {
    const route: RouteRecordRaw = {
      path: item.path,
      name: item.name,
      component: () => importComponent(item.component as string),
      children: item.children && item.children.length > 0 ? generateRoutes(item.children) : undefined,
    }

    return route
  })
}

/**
 * 路由守卫 - 动态加载路由
 */
router.beforeEach(async (to, from, next) => {
  if (!isDynamicRoutesLoaded) {
    try {
      const menuData = await fetchMenuData()
      const dynamicRoutes = generateRoutes(menuData)
      dynamicRoutes.forEach((route) => {
        router.addRoute(route)
      })
      isDynamicRoutesLoaded = true
      next({ ...to, replace: true })
    } catch (error) {
      console.error('加载动态路由失败:', error)
      next()
    }
  } else {
    next()
  }
})

export default router
