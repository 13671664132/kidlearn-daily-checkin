<template>
  <header class="app-header">
    <div class="header-left">
      <!-- Logo和标题 -->
      <div class="logo-container" @click="goHome">
        <div class="logo">
          <el-icon size="28"><Promotion /></el-icon>
        </div>
        <h1 class="app-title">儿童学习打卡</h1>
      </div>
    </div>

    <div class="header-center">
      <!-- 导航菜单 -->
      <el-menu
        :default-active="activeMenu"
        mode="horizontal"
        @select="handleMenuSelect"
        class="nav-menu"
      >
        <el-menu-item index="/child/home">
          <el-icon><HomeFilled /></el-icon>
          <span>学习乐园</span>
        </el-menu-item>
        <el-menu-item index="/child/calendar">
          <el-icon><Calendar /></el-icon>
          <span>学习日历</span>
        </el-menu-item>
        <el-menu-item index="/child/wordbook">
          <el-icon><Notebook /></el-icon>
          <span>单词本</span>
        </el-menu-item>
        <el-menu-item index="/child/profile">
          <el-icon><Trophy /></el-icon>
          <span>我的等级</span>
        </el-menu-item>
      </el-menu>
    </div>

    <div class="header-right">
      <!-- 积分和等级显示 -->
      <div class="points-display" v-if="isAuthenticated">
        <el-tag class="points-tag" :color="levelBadgeColor" effect="dark">
          <el-icon><StarFilled /></el-icon>
          <span class="points-text">{{ currentPoints }} 积分</span>
        </el-tag>
        <el-tooltip content="查看等级详情">
          <el-button class="level-badge" circle @click="showLevelDialog">
            <span class="level-number">Lv.{{ currentLevel }}</span>
          </el-button>
        </el-tooltip>
      </div>

      <!-- 用户头像和下拉菜单 -->
      <div class="user-avatar" v-if="isAuthenticated">
        <el-dropdown @command="handleUserCommand">
          <div class="avatar-container">
            <el-avatar :size="36" :src="userAvatar" class="avatar">
              <span v-if="!userAvatar">{{ userName.charAt(0) }}</span>
            </el-avatar>
            <span class="user-name">{{ userName }}</span>
            <el-icon><ArrowDown /></el-icon>
          </div>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item command="profile">
                <el-icon><User /></el-icon>
                个人资料
              </el-dropdown-item>
              <el-dropdown-item command="settings">
                <el-icon><Setting /></el-icon>
                设置
              </el-dropdown-item>
              <el-dropdown-item divided command="logout">
                <el-icon><SwitchButton /></el-icon>
                退出登录
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </div>

      <!-- 登录/注册按钮 -->
      <div class="auth-buttons" v-else>
        <el-button type="primary" @click="goLogin">登录</el-button>
        <el-button @click="goRegister">注册</el-button>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { usePointsStore } from '@/stores/points'
import {
  Promotion,
  HomeFilled,
  Calendar,
  Notebook,
  Trophy,
  StarFilled,
  User,
  Setting,
  SwitchButton,
  ArrowDown
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const pointsStore = usePointsStore()

// 计算属性
const isAuthenticated = computed(() => userStore.isAuthenticated)
const userName = computed(() => {
  if (!userStore.userInfo) return '游客'
  if (userStore.isChild) return (userStore.userInfo as any).name
  return (userStore.userInfo as any).name || '家长'
})
const userAvatar = computed(() => {
  if (!userStore.userInfo) return ''
  return (userStore.userInfo as any).avatar || ''
})
const currentPoints = computed(() => pointsStore.currentPoints)
const currentLevel = computed(() => pointsStore.currentLevel)
const levelBadgeColor = computed(() => pointsStore.levelBadgeColor)
const activeMenu = computed(() => router.currentRoute.value.path)

// 方法
const goHome = () => {
  if (isAuthenticated.value) {
    if (userStore.isChild) {
      router.push('/child/home')
    } else {
      router.push('/parent/dashboard')
    }
  } else {
    router.push('/')
  }
}

const goLogin = () => {
  router.push('/login')
}

const goRegister = () => {
  router.push('/register')
}

const handleMenuSelect = (index: string) => {
  router.push(index)
}

const showLevelDialog = () => {
  // TODO: 显示等级详情对话框
  console.log('显示等级详情')
}

const handleUserCommand = (command: string) => {
  switch (command) {
    case 'profile':
      router.push('/child/profile')
      break
    case 'settings':
      router.push('/settings')
      break
    case 'logout':
      userStore.logout()
      router.push('/')
      break
  }
}
</script>

<style scoped lang="scss">
.app-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 64px;
  padding: 0 24px;
  background: linear-gradient(135deg, #1e90ff 0%, #0d6efd 100%);
  box-shadow: 0 4px 12px rgba(30, 144, 255, 0.2);
  color: white;
  position: sticky;
  top: 0;
  z-index: 1000;

  .header-left {
    flex: 0 0 auto;
    
    .logo-container {
      display: flex;
      align-items: center;
      cursor: pointer;
      transition: transform 0.2s;
      
      &:hover {
        transform: scale(1.05);
      }
      
      .logo {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 40px;
        height: 40px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        margin-right: 12px;
        
        .el-icon {
          color: white;
        }
      }
      
      .app-title {
        font-size: 20px;
        font-weight: bold;
        margin: 0;
        text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
        color: white;
      }
    }
  }

  .header-center {
    flex: 1;
    display: flex;
    justify-content: center;
    
    .nav-menu {
      background: transparent;
      border-bottom: none;
      
      :deep(.el-menu-item) {
        color: rgba(255, 255, 255, 0.9);
        background: transparent;
        font-size: 16px;
        height: 56px;
        margin: 0 4px;
        
        &.is-active {
          color: white;
          border-bottom: 3px solid #ffd700;
        }
        
        &:hover {
          background: rgba(255, 255, 255, 0.1);
          color: white;
        }
        
        .el-icon {
          margin-right: 6px;
        }
      }
    }
  }

  .header-right {
    flex: 0 0 auto;
    display: flex;
    align-items: center;
    gap: 16px;
    
    .points-display {
      display: flex;
      align-items: center;
      gap: 8px;
      
      .points-tag {
        border: none;
        font-weight: bold;
        font-size: 14px;
        height: 32px;
        display: flex;
        align-items: center;
        
        .el-icon {
          margin-right: 4px;
        }
        
        .points-text {
          color: white;
        }
      }
      
      .level-badge {
        width: 40px;
        height: 40px;
        padding: 0;
        background: linear-gradient(135deg, #ffd700 0%, #ff9800 100%);
        border: 2px solid white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
        
        .level-number {
          font-weight: bold;
          font-size: 14px;
          color: white;
        }
        
        &:hover {
          transform: scale(1.1);
        }
      }
    }
    
    .user-avatar {
      .avatar-container {
        display: flex;
        align-items: center;
        cursor: pointer;
        padding: 4px 8px;
        border-radius: 20px;
        background: rgba(255, 255, 255, 0.1);
        transition: background 0.2s;
        
        &:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        
        .avatar {
          margin-right: 8px;
          background: linear-gradient(135deg, #4FC3F7 0%, #1e90ff 100%);
          color: white;
          font-weight: bold;
        }
        
        .user-name {
          font-weight: 500;
          margin-right: 8px;
          color: white;
        }
        
        .el-icon {
          color: white;
          font-size: 12px;
        }
      }
    }
    
    .auth-buttons {
      display: flex;
      gap: 8px;
      
      .el-button {
        font-weight: bold;
        
        &:first-child {
          background: white;
          color: #1e90ff;
          border: none;
          
          &:hover {
            background: rgba(255, 255, 255, 0.9);
          }
        }
        
        &:last-child {
          background: transparent;
          color: white;
          border: 1px solid rgba(255, 255, 255, 0.3);
          
          &:hover {
            background: rgba(255, 255, 255, 0.1);
          }
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .app-header {
    padding: 0 12px;
    
    .app-title {
      font-size: 16px;
    }
    
    .nav-menu {
      :deep(.el-menu-item) {
        font-size: 14px;
        padding: 0 8px;
        
        .el-icon {
          display: none;
        }
      }
    }
    
    .points-display {
      .points-tag {
        display: none;
      }
    }
    
    .user-avatar {
      .avatar-container {
        .user-name {
          display: none;
        }
      }
    }
  }
}
</style>