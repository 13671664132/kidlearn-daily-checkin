import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'

// 儿童端路由
const childRoutes: RouteRecordRaw[] = [
  {
    path: '/child/home',
    name: 'ChildHome',
    component: () => import('@/views/child/ChildHome.vue'),
    meta: { title: '学习乐园', requiresAuth: true, role: 'child' }
  },
  {
    path: '/child/calendar',
    name: 'ChildCalendar',
    component: () => import('@/views/child/ChildCalendar.vue'),
    meta: { title: '学习日历', requiresAuth: true, role: 'child' }
  },
  {
    path: '/child/learning/:planId',
    name: 'ChildLearning',
    component: () => import('@/views/child/ChildLearning.vue'),
    meta: { title: '开始学习', requiresAuth: true, role: 'child' }
  },
  {
    path: '/child/wordbook',
    name: 'ChildWordbook',
    component: () => import('@/views/child/ChildWordbook.vue'),
    meta: { title: '英语单词本', requiresAuth: true, role: 'child' }
  },
  {
    path: '/child/profile',
    name: 'ChildProfile',
    component: () => import('@/views/child/ChildProfile.vue'),
    meta: { title: '我的等级', requiresAuth: true, role: 'child' }
  }
]

// 家长端路由
const parentRoutes: RouteRecordRaw[] = [
  {
    path: '/parent/dashboard',
    name: 'ParentDashboard',
    component: () => import('@/views/parent/ParentDashboard.vue'),
    meta: { title: '家长仪表盘', requiresAuth: true, role: 'parent' }
  },
  {
    path: '/parent/children',
    name: 'ParentChildren',
    component: () => import('@/views/parent/ParentChildren.vue'),
    meta: { title: '孩子管理', requiresAuth: true, role: 'parent' }
  },
  {
    path: '/parent/reports/:childId',
    name: 'ParentReports',
    component: () => import('@/views/parent/ParentReports.vue'),
    meta: { title: '学习报告', requiresAuth: true, role: 'parent' }
  },
  {
    path: '/parent/settings',
    name: 'ParentSettings',
    component: () => import('@/views/parent/ParentSettings.vue'),
    meta: { title: '系统设置', requiresAuth: true, role: 'parent' }
  }
]

// 公共路由
const publicRoutes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Welcome',
    component: () => import('@/views/public/Welcome.vue'),
    meta: { title: '欢迎来到学习乐园' }
  },
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/auth/Login.vue'),
    meta: { title: '登录' }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/auth/Register.vue'),
    meta: { title: '注册' }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/public/NotFound.vue'),
    meta: { title: '页面未找到' }
  }
]

const routes = [...publicRoutes, ...childRoutes, ...parentRoutes]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由守卫
router.beforeEach((to, from, next) => {
  // 设置页面标题
  document.title = to.meta.title ? `${to.meta.title} - 儿童学习打卡` : '儿童学习打卡'

  // 检查是否需要认证
  if (to.meta.requiresAuth) {
    const userStore = useUserStore()
    
    // 如果未登录，重定向到登录页
    if (!userStore.isAuthenticated) {
      next('/login')
      return
    }

    // 检查角色权限
    if (to.meta.role && to.meta.role !== userStore.role) {
      // 角色不匹配，根据当前角色重定向到相应首页
      if (userStore.isChild) {
        next('/child/home')
      } else if (userStore.isParent) {
        next('/parent/dashboard')
      } else {
        next('/')
      }
      return
    }
  }

  next()
})

export default router