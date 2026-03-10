<template>
  <aside class="app-sidebar" :class="{ 'collapsed': isCollapsed }">
    <!-- 折叠按钮 -->
    <div class="sidebar-toggle" @click="toggleCollapse">
      <el-icon :size="20">
        <component :is="isCollapsed ? 'ArrowRightBold' : 'ArrowLeftBold'" />
      </el-icon>
    </div>

    <!-- 用户信息卡片 -->
    <div class="user-card" v-if="isAuthenticated">
      <el-avatar :size="isCollapsed ? 36 : 64" :src="userAvatar" class="user-avatar">
        <span v-if="!userAvatar">{{ userName.charAt(0) }}</span>
      </el-avatar>
      
      <div class="user-info" v-show="!isCollapsed">
        <h3 class="user-name">{{ userName }}</h3>
        <p class="user-role">
          <el-tag :type="userRoleTagType" size="small" effect="plain">
            {{ userRoleText }}
          </el-tag>
        </p>
        <div class="streak-info">
          <el-icon class="streak-icon"><Fire /></el-icon>
          <span class="streak-text">连续打卡 {{ streakDays }} 天</span>
        </div>
      </div>
    </div>

    <!-- 导航菜单 -->
    <el-menu
      :default-active="activeMenu"
      class="sidebar-menu"
      :collapse="isCollapsed"
      @select="handleMenuSelect"
    >
      <!-- 儿童端菜单 -->
      <template v-if="isChild">
        <el-menu-item index="/child/home">
          <el-icon><HomeFilled /></el-icon>
          <template #title>学习乐园</template>
          <el-badge :value="todayPlansCount" :max="99" class="badge-item" />
        </el-menu-item>
        
        <el-menu-item index="/child/calendar">
          <el-icon><Calendar /></el-icon>
          <template #title>学习日历</template>
        </el-menu-item>
        
        <el-sub-menu index="learning">
          <template #title>
            <el-icon><Reading /></el-icon>
            <span>学科学习</span>
          </template>
          <el-menu-item index="/learning/math">
            <el-icon><DataAnalysis /></el-icon>
            <span>数学</span>
            <el-tag v-if="mathDifficulty === 'hard'" type="danger" size="small">挑战</el-tag>
          </el-menu-item>
          <el-menu-item index="/learning/chinese">
            <el-icon><EditPen /></el-icon>
            <span>语文</span>
          </el-menu-item>
          <el-menu-item index="/learning/english">
            <el-icon><ChatLineSquare /></el-icon>
            <span>英语</span>
          </el-menu-item>
          <el-menu-item index="/learning/science">
            <el-icon><Experiment /></el-icon>
            <span>科学</span>
          </el-menu-item>
        </el-sub-menu>
        
        <el-menu-item index="/child/wordbook">
          <el-icon><Notebook /></el-icon>
          <template #title>英语单词本</template>
          <el-badge :value="reviewWordsCount" :max="99" class="badge-item" />
        </el-menu-item>
        
        <el-menu-item index="/child/profile">
          <el-icon><Trophy /></el-icon>
          <template #title>我的等级</template>
          <div class="level-indicator" :style="{ backgroundColor: levelBadgeColor }"></div>
        </el-menu-item>
      </template>
      
      <!-- 家长端菜单 -->
      <template v-if="isParent">
        <el-menu-item index="/parent/dashboard">
          <el-icon><DataBoard /></el-icon>
          <template #title>家长仪表盘</template>
        </el-menu-item>
        
        <el-menu-item index="/parent/children">
          <el-icon><UserFilled /></el-icon>
          <template #title>孩子管理</template>
          <el-badge :value="childrenCount" :max="99" class="badge-item" />
        </el-menu-item>
        
        <el-sub-menu index="reports">
          <template #title>
            <el-icon><Document /></el-icon>
            <span>学习报告</span>
          </template>
          <el-menu-item 
            v-for="child in childrenList" 
            :key="child.id" 
            :index="`/parent/reports/${child.id}`"
          >
            <el-avatar :size="24" :src="child.avatar" class="child-avatar">
              <span>{{ child.name.charAt(0) }}</span>
            </el-avatar>
            <span>{{ child.name }}</span>
          </el-menu-item>
        </el-sub-menu>
        
        <el-menu-item index="/parent/settings">
          <el-icon><Setting /></el-icon>
          <template #title>系统设置</template>
        </el-menu-item>
      </template>
      
      <!-- 公共菜单 -->
      <el-divider v-if="isAuthenticated" />
      
      <el-menu-item index="/help">
        <el-icon><QuestionFilled /></el-icon>
        <template #title>帮助中心</template>
      </el-menu-item>
      
      <el-menu-item index="/about">
        <el-icon><InfoFilled /></el-icon>
        <template #title>关于我们</template>
      </el-menu-item>
    </el-menu>

    <!-- 底部操作按钮 -->
    <div class="sidebar-footer" v-show="!isCollapsed">
      <el-button 
        v-if="isAuthenticated" 
        type="danger" 
        plain 
        @click="handleLogout" 
        class="logout-btn"
      >
        <el-icon><SwitchButton /></el-icon>
        退出登录
      </el-button>
      
      <el-button type="primary" @click="handleQuickStart" class="quick-start-btn">
        <el-icon><VideoPlay /></el-icon>
        快速开始
      </el-button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { usePointsStore } from '@/stores/points'
import { useLearningStore } from '@/stores/learning'
import {
  ArrowLeftBold,
  ArrowRightBold,
  HomeFilled,
  Calendar,
  Reading,
  DataAnalysis,
  EditPen,
  ChatLineSquare,
  Experiment,
  Notebook,
  Trophy,
  DataBoard,
  UserFilled,
  Document,
  Setting,
  QuestionFilled,
  InfoFilled,
  SwitchButton,
  VideoPlay,
  Fire
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const pointsStore = usePointsStore()
const learningStore = useLearningStore()

// 状态
const isCollapsed = ref(false)

// 计算属性
const isAuthenticated = computed(() => userStore.isAuthenticated)
const isChild = computed(() => userStore.isChild)
const isParent = computed(() => userStore.isParent)
const userName = computed(() => {
  if (!userStore.userInfo) return '游客'
  if (userStore.isChild) return (userStore.userInfo as any).name
  return (userStore.userInfo as any).name || '家长'
})
const userAvatar = computed(() => {
  if (!userStore.userInfo) return ''
  return (userStore.userInfo as any).avatar || ''
})
const userRoleTagType = computed(() => isChild.value ? 'success' : 'primary')
const userRoleText = computed(() => isChild.value ? '小朋友' : '家长')
const streakDays = computed(() => pointsStore.streakDays)
const levelBadgeColor = computed(() => pointsStore.levelBadgeColor)
const activeMenu = computed(() => router.currentRoute.value.path)

// 模拟数据
const todayPlansCount = computed(() => learningStore.todayLearning.plans.filter(p => p.status !== 'completed').length)
const reviewWordsCount = ref(5)
const childrenCount = computed(() => userStore.currentChild ? 1 : 0)
const childrenList = computed(() => userStore.currentChild ? [userStore.currentChild] : [])
const mathDifficulty = 'hard' // 根据项目规格，数学难度为三年级以上

// 方法
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
}

const handleMenuSelect = (index: string) => {
  router.push(index)
}

const handleLogout = () => {
  userStore.logout()
  router.push('/')
}

const handleQuickStart = () => {
  if (isChild.value) {
    if (todayPlansCount.value > 0) {
      const firstPlan = learningStore.todayLearning.plans.find(p => p.status !== 'completed')
      if (firstPlan) {
        router.push(`/child/learning/${firstPlan.id}`)
      }
    } else {
      router.push('/child/home')
    }
  } else {
    router.push('/parent/dashboard')
  }
}
</script>

<style scoped lang="scss">
.app-sidebar {
  width: 240px;
  height: 100vh;
  background: linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%);
  border-right: 1px solid #e9ecef;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  z-index: 900;
  transition: width 0.3s ease;
  
  &.collapsed {
    width: 64px;
    
    .sidebar-toggle {
      justify-content: center;
    }
    
    .user-info {
      display: none;
    }
    
    .badge-item {
      display: none;
    }
    
    .level-indicator {
      width: 8px;
      height: 8px;
      border-radius: 50%;
      margin-left: 4px;
    }
    
    .sidebar-footer {
      padding: 12px;
      
      .el-button {
        min-width: auto;
        padding: 8px;
        
        .el-icon {
          margin-right: 0;
        }
        
        span {
          display: none;
        }
      }
    }
  }
  
  .sidebar-toggle {
    height: 48px;
    display: flex;
    align-items: center;
    padding: 0 16px;
    border-bottom: 1px solid #e9ecef;
    cursor: pointer;
    background: rgba(30, 144, 255, 0.05);
    transition: background 0.2s;
    
    &:hover {
      background: rgba(30, 144, 255, 0.1);
    }
    
    .el-icon {
      color: #1e90ff;
    }
  }
  
  .user-card {
    padding: 24px 16px;
    text-align: center;
    border-bottom: 1px solid #e9ecef;
    
    .user-avatar {
      margin: 0 auto 16px;
      background: linear-gradient(135deg, #4FC3F7 0%, #1e90ff 100%);
      color: white;
      font-weight: bold;
      box-shadow: 0 4px 12px rgba(30, 144, 255, 0.2);
    }
    
    .user-info {
      .user-name {
        margin: 0 0 8px;
        font-size: 18px;
        font-weight: bold;
        color: #333;
      }
      
      .user-role {
        margin: 0 0 12px;
      }
      
      .streak-info {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 6px;
        font-size: 13px;
        color: #666;
        
        .streak-icon {
          color: #ff9800;
        }
        
        .streak-text {
          font-weight: 500;
        }
      }
    }
  }
  
  .sidebar-menu {
    flex: 1;
    border-right: none;
    background: transparent;
    
    :deep(.el-menu-item),
    :deep(.el-sub-menu__title) {
      height: 48px;
      margin: 4px 8px;
      border-radius: 8px;
      font-size: 15px;
      font-weight: 500;
      color: #555;
      
      &.is-active {
        background: linear-gradient(135deg, rgba(30, 144, 255, 0.1) 0%, rgba(30, 144, 255, 0.2) 100%);
        color: #1e90ff;
        border-left: 3px solid #1e90ff;
      }
      
      &:hover {
        background: rgba(30, 144, 255, 0.05);
      }
      
      .el-icon {
        margin-right: 12px;
        font-size: 18px;
      }
      
      .badge-item {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
      }
      
      .level-indicator {
        position: absolute;
        right: 12px;
        top: 50%;
        transform: translateY(-50%);
        width: 12px;
        height: 12px;
        border-radius: 50%;
      }
    }
    
    .child-avatar {
      margin-right: 8px;
      background: linear-gradient(135deg, #4FC3F7 0%, #1e90ff 100%);
      color: white;
      font-size: 12px;
    }
  }
  
  .sidebar-footer {
    padding: 16px;
    border-top: 1px solid #e9ecef;
    background: rgba(248, 249, 250, 0.8);
    
    .el-button {
      width: 100%;
      margin-bottom: 8px;
      font-weight: 500;
      
      .el-icon {
        margin-right: 8px;
      }
      
      &.logout-btn {
        border-color: #f56c6c;
        color: #f56c6c;
        
        &:hover {
          background: rgba(245, 108, 108, 0.1);
        }
      }
      
      &.quick-start-btn {
        background: linear-gradient(135deg, #1e90ff 0%, #0d6efd 100%);
        border: none;
        color: white;
        
        &:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(30, 144, 255, 0.3);
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .app-sidebar {
    width: 64px;
    
    .user-info {
      display: none;
    }
    
    .badge-item {
      display: none;
    }
    
    .sidebar-footer {
      padding: 12px;
      
      .el-button {
        min-width: auto;
        padding: 8px;
        
        .el-icon {
          margin-right: 0;
        }
        
        span {
          display: none;
        }
      }
    }
  }
}
</style>