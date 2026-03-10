/**
 * 认证相关的模拟API接口
 * 这些接口模拟真实后端API的调用格式，但实际使用localStorage存储数据
 */

import * as authService from '@/services/auth.service'

// 模拟API延迟（毫秒）
const SIMULATED_DELAY = 200

const simulateDelay = () => {
  return new Promise(resolve => setTimeout(resolve, SIMULATED_DELAY))
}

/**
 * 用户登录API
 * @param {Object} credentials - 登录凭证 {username, password}
 * @returns {Promise<Object>} 登录结果 {success, data, message}
 */
export const login = async (credentials) => {
  await simulateDelay()
  
  try {
    const user = await authService.login(credentials)
    return {
      success: true,
      data: {
        user,
        token: authService.getSessionToken()
      },
      message: '登录成功'
    }
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.message
    }
  }
}

/**
 * 用户注册API
 * @param {Object} userData - 用户注册数据
 * @returns {Promise<Object>} 注册结果 {success, data, message}
 */
export const register = async (userData) => {
  await simulateDelay()
  
  try {
    const user = await authService.register(userData)
    return {
      success: true,
      data: {
        user,
        token: authService.getSessionToken()
      },
      message: '注册成功'
    }
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.message
    }
  }
}

/**
 * 用户登出API
 * @returns {Promise<Object>} 登出结果 {success, data, message}
 */
export const logout = async () => {
  await simulateDelay()
  
  try {
    await authService.logout()
    return {
      success: true,
      data: null,
      message: '登出成功'
    }
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.message
    }
  }
}

/**
 * 获取当前用户信息API
 * @returns {Promise<Object>} 用户信息结果 {success, data, message}
 */
export const getCurrentUser = async () => {
  await simulateDelay()
  
  const user = authService.getCurrentUser()
  
  if (user) {
    return {
      success: true,
      data: { user },
      message: '获取用户信息成功'
    }
  } else {
    return {
      success: false,
      data: null,
      message: '用户未登录'
    }
  }
}

/**
 * 获取家长的所有孩子API
 * @param {string} parentId - 家长ID
 * @returns {Promise<Object>} 孩子列表结果 {success, data, message}
 */
export const getChildren = async (parentId) => {
  await simulateDelay()
  
  try {
    const children = authService.getChildrenByParentId(parentId)
    return {
      success: true,
      data: { children },
      message: '获取孩子列表成功'
    }
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.message
    }
  }
}

/**
 * 更新用户信息API
 * @param {string} userId - 用户ID
 * @param {Object} updates - 更新数据
 * @returns {Promise<Object>} 更新结果 {success, data, message}
 */
export const updateProfile = async (userId, updates) => {
  await simulateDelay()
  
  try {
    const user = await authService.updateUser(userId, updates)
    return {
      success: true,
      data: { user },
      message: '更新用户信息成功'
    }
  } catch (error) {
    return {
      success: false,
      data: null,
      message: error.message
    }
  }
}

/**
 * 健康检查API
 * @returns {Promise<Object>} 健康检查结果 {success, data, message}
 */
export const healthCheck = async () => {
  await simulateDelay()
  
  return {
    success: true,
    data: {
      status: 'healthy',
      timestamp: new Date().toISOString(),
      version: '1.0.0'
    },
    message: '服务运行正常'
  }
}

/**
 * 模拟网络错误
 */
export const simulateNetworkError = async () => {
  await simulateDelay()
  
  throw new Error('网络连接失败，请检查网络设置')
}

export default {
  login,
  register,
  logout,
  getCurrentUser,
  getChildren,
  updateProfile,
  healthCheck,
  simulateNetworkError
}