import { defineStore } from 'pinia'
import { ref, computed, watch } from 'vue'
import type { User } from '@/services/auth.service'
import * as authService from '@/services/auth.service'
import { STORAGE_KEYS } from '@/services/auth.service'

export interface ChildInfo {
  id: string
  name: string
  age: number
  grade: string
  avatar: string
  currentPoints: number
  currentLevel: number
  streakDays: number
}

export interface ParentInfo {
  id: string
  name: string
  email: string
  avatar: string
  children: ChildInfo[]
}

export type UserRole = 'child' | 'parent' | 'guest'

export const useUserStore = defineStore('user', () => {
  // 状态
  const isAuthenticated = ref(authService.isAuthenticated())
  const role = ref<UserRole>(authService.getCurrentUserRole() || 'guest')
  const userInfo = ref<User | null>(authService.getCurrentUser())
  const token = ref<string | null>(authService.getSessionToken())

  // 监听localStorage变化（用于标签页同步）
  if (typeof window !== 'undefined') {
    window.addEventListener('storage', (event) => {
      if (event.key === STORAGE_KEYS.CURRENT_USER) {
        const currentUser = authService.getCurrentUser()
        isAuthenticated.value = !!currentUser
        role.value = currentUser?.role || 'guest'
        userInfo.value = currentUser
        token.value = authService.getSessionToken()
      }
    })
  }

  // getters
  const isChild = computed(() => role.value === 'child')
  const isParent = computed(() => role.value === 'parent')
  const currentChild = computed(() => {
    if (isParent.value && userInfo.value) {
      // 家长可以切换当前管理的孩子
      const children = authService.getChildrenByParentId(userInfo.value.id)
      return children.length > 0 ? children[0] : null
    }
    return null
  })

  // actions
  const login = async (username: string, password: string) => {
    try {
      const user = await authService.login({ username, password })
      
      isAuthenticated.value = true
      role.value = user.role
      userInfo.value = user
      token.value = authService.getSessionToken()
      
      return Promise.resolve()
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const register = async (userData: any) => {
    try {
      const user = await authService.register(userData)
      
      isAuthenticated.value = true
      role.value = user.role
      userInfo.value = user
      token.value = authService.getSessionToken()
      
      return Promise.resolve(user)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  const logout = () => {
    authService.logout()
    
    isAuthenticated.value = false
    role.value = 'guest'
    userInfo.value = null
    token.value = null
  }

  const updateChildPoints = (points: number) => {
    if (isChild.value && userInfo.value) {
      authService.updateUser(userInfo.value.id, {
        currentPoints: userInfo.value.currentPoints + points
      }).then(updatedUser => {
        userInfo.value = updatedUser
      })
    }
  }

  const updateChildLevel = (level: number) => {
    if (isChild.value && userInfo.value) {
      authService.updateUser(userInfo.value.id, {
        currentLevel: level
      }).then(updatedUser => {
        userInfo.value = updatedUser
      })
    }
  }

  const getChildren = () => {
    if (userInfo.value?.role === 'parent') {
      return authService.getChildrenByParentId(userInfo.value.id)
    }
    return []
  }

  const addChild = async (childData: any) => {
    if (userInfo.value?.role === 'parent') {
      try {
        const child = await authService.addChildAccount(userInfo.value.id, childData)
        return Promise.resolve(child)
      } catch (error) {
        return Promise.reject(error)
      }
    }
    throw new Error('只有家长可以添加孩子账户')
  }

  const updateProfile = async (updates: Partial<User>) => {
    if (!userInfo.value) {
      throw new Error('用户未登录')
    }
    
    try {
      const updatedUser = await authService.updateUser(userInfo.value.id, updates)
      userInfo.value = updatedUser
      return Promise.resolve(updatedUser)
    } catch (error) {
      return Promise.reject(error)
    }
  }

  // 初始化时从localStorage加载
  const initialize = () => {
    const currentUser = authService.getCurrentUser()
    isAuthenticated.value = !!currentUser
    role.value = currentUser?.role || 'guest'
    userInfo.value = currentUser
    token.value = authService.getSessionToken()
  }

  return {
    // 状态
    isAuthenticated,
    role,
    userInfo,
    token,
    
    // getters
    isChild,
    isParent,
    currentChild,
    
    // actions
    login,
    register,
    logout,
    updateChildPoints,
    updateChildLevel,
    getChildren,
    addChild,
    updateProfile,
    initialize
  }
})