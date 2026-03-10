<template>
  <main class="app-main" :class="{ 'with-sidebar': hasSidebar, 'with-header': hasHeader }">
    <!-- 页面标题区域 -->
    <div class="page-header" v-if="showPageHeader">
      <div class="page-title-container">
        <h2 class="page-title">
          {{ pageTitle }}
          <el-tag v-if="pageTag" :type="pageTagType" size="small" class="page-tag">
            {{ pageTag }}
          </el-tag>
        </h2>
        <p class="page-description" v-if="pageDescription">{{ pageDescription }}</p>
      </div>
      
      <div class="page-actions" v-if="hasPageActions">
        <slot name="actions">
          <!-- 默认操作按钮 -->
          <el-button-group>
            <el-button v-if="showBackButton" @click="goBack">
              <el-icon><ArrowLeft /></el-icon>
              返回
            </el-button>
            <el-button v-if="showRefreshButton" @click="refreshPage">
              <el-icon><Refresh /></el-icon>
              刷新
            </el-button>
            <el-button v-if="showHelpButton" type="primary" plain @click="showHelp">
              <el-icon><QuestionFilled /></el-icon>
              帮助
            </el-button>
          </el-button-group>
        </slot>
      </div>
    </div>
    
    <!-- 内容区域 -->
    <div class="content-container">
      <!-- 加载状态 -->
      <div v-if="isLoading" class="loading-state">
        <el-icon class="loading-icon" :size="48"><Loading /></el-icon>
        <p class="loading-text">加载中...</p>
      </div>
      
      <!-- 空状态 -->
      <div v-else-if="isEmpty" class="empty-state">
        <el-icon class="empty-icon" :size="64"><Box /></el-icon>
        <h3 class="empty-title">{{ emptyTitle || '暂无数据' }}</h3>
        <p class="empty-description">{{ emptyDescription || '当前没有内容，请稍后再试' }}</p>
        <el-button v-if="showEmptyAction" type="primary" @click="emptyAction">
          <el-icon><Plus /></el-icon>
          {{ emptyActionText || '创建内容' }}
        </el-button>
      </div>
      
      <!-- 错误状态 -->
      <div v-else-if="hasError" class="error-state">
        <el-icon class="error-icon" :size="64"><Warning /></el-icon>
        <h3 class="error-title">{{ errorTitle || '出错了' }}</h3>
        <p class="error-description">{{ errorDescription || '加载数据时出现错误，请重试' }}</p>
        <el-button-group>
          <el-button @click="retryAction">
            <el-icon><Refresh /></el-icon>
            重试
          </el-button>
          <el-button type="primary" plain @click="goHomeAction">
            <el-icon><HomeFilled /></el-icon>
            返回首页
          </el-button>
        </el-button-group>
      </div>
      
      <!-- 正常内容 -->
      <div v-else class="main-content">
        <slot>
          <!-- 默认插槽内容 -->
          <div class="welcome-message">
            <h3>欢迎使用儿童学习打卡系统</h3>
            <p>请选择左侧菜单开始学习之旅</p>
          </div>
        </slot>
      </div>
    </div>
    
    <!-- 浮动操作按钮 -->
    <div class="floating-actions" v-if="showFloatingActions">
      <el-tooltip content="快速开始学习" placement="left">
        <el-button 
          type="primary" 
          circle 
          size="large" 
          class="floating-btn primary-btn"
          @click="handleQuickStart"
        >
          <el-icon><VideoPlay /></el-icon>
        </el-button>
      </el-tooltip>
      
      <el-tooltip content="查看今日任务" placement="left">
        <el-button 
          type="success" 
          circle 
          size="large" 
          class="floating-btn success-btn"
          @click="handleTodayTasks"
        >
          <el-icon><Check /></el-icon>
        </el-button>
      </el-tooltip>
      
      <el-tooltip content="我的等级" placement="left">
        <el-button 
          :style="{ backgroundColor: levelBadgeColor }" 
          circle 
          size="large" 
          class="floating-btn level-btn"
          @click="handleMyLevel"
        >
          <el-icon><Trophy /></el-icon>
        </el-button>
      </el-tooltip>
      
      <el-tooltip content="求助" placement="left">
        <el-button 
          type="info" 
          circle 
          size="large" 
          class="floating-btn help-btn"
          @click="handleHelp"
        >
          <el-icon><QuestionFilled /></el-icon>
        </el-button>
      </el-tooltip>
    </div>
  </main>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePointsStore } from '@/stores/points'

// 定义props
interface Props {
  hasSidebar?: boolean
  hasHeader?: boolean
  showPageHeader?: boolean
  pageTitle?: string
  pageTag?: string
  pageTagType?: 'success' | 'warning' | 'danger' | 'info'
  pageDescription?: string
  hasPageActions?: boolean
  showBackButton?: boolean
  showRefreshButton?: boolean
  showHelpButton?: boolean
  isLoading?: boolean
  isEmpty?: boolean
  emptyTitle?: string
  emptyDescription?: string
  showEmptyAction?: boolean
  emptyActionText?: string
  hasError?: boolean
  errorTitle?: string
  errorDescription?: string
  showFloatingActions?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  hasSidebar: true,
  hasHeader: true,
  showPageHeader: true,
  pageTitle: '页面标题',
  pageTag: '',
  pageTagType: 'info',
  pageDescription: '',
  hasPageActions: false,
  showBackButton: false,
  showRefreshButton: false,
  showHelpButton: false,
  isLoading: false,
  isEmpty: false,
  emptyTitle: '',
  emptyDescription: '',
  showEmptyAction: false,
  emptyActionText: '',
  hasError: false,
  errorTitle: '',
  errorDescription: '',
  showFloatingActions: true
})

const router = useRouter()
const pointsStore = usePointsStore()

// 计算属性
const levelBadgeColor = computed(() => pointsStore.levelBadgeColor)

// 方法
const goBack = () => {
  router.go(-1)
}

const refreshPage = () => {
  window.location.reload()
}

const showHelp = () => {
  // TODO: 显示帮助对话框
  console.log('显示帮助')
}

const emptyAction = () => {
  // 默认空状态操作
  console.log('执行空状态操作')
}

const retryAction = () => {
  // 重试加载数据
  console.log('重试加载')
}

const goHomeAction = () => {
  router.push('/')
}

const handleQuickStart = () => {
  // 快速开始学习
  router.push('/child/home')
}

const handleTodayTasks = () => {
  // 查看今日任务
  router.push('/child/calendar')
}

const handleMyLevel = () => {
  // 查看我的等级
  router.push('/child/profile')
}

const handleHelp = () => {
  // 显示帮助
  showHelp()
}
</script>

<style scoped lang="scss">
.app-main {
  min-height: calc(100vh - 64px);
  background: #f8f9fa;
  transition: margin-left 0.3s ease;
  
  &.with-sidebar {
    margin-left: 240px;
    
    @media (max-width: 768px) {
      margin-left: 64px;
    }
  }
  
  &.with-header {
    padding-top: 64px;
  }
  
  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 32px;
    background: white;
    border-bottom: 1px solid #e9ecef;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
    
    .page-title-container {
      .page-title {
        margin: 0 0 8px;
        font-size: 24px;
        font-weight: bold;
        color: #333;
        display: flex;
        align-items: center;
        gap: 12px;
        
        .page-tag {
          font-weight: bold;
          height: 24px;
          line-height: 22px;
        }
      }
      
      .page-description {
        margin: 0;
        font-size: 15px;
        color: #666;
        line-height: 1.5;
      }
    }
    
    .page-actions {
      .el-button-group {
        .el-button {
          font-weight: 500;
          
          .el-icon {
            margin-right: 6px;
          }
        }
      }
    }
  }
  
  .content-container {
    padding: 24px 32px;
    min-height: calc(100vh - 160px);
    
    .loading-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      
      .loading-icon {
        color: #1e90ff;
        animation: spin 1s linear infinite;
      }
      
      .loading-text {
        margin-top: 16px;
        font-size: 16px;
        color: #666;
      }
    }
    
    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      text-align: center;
      
      .empty-icon {
        color: #adb5bd;
        margin-bottom: 20px;
      }
      
      .empty-title {
        margin: 0 0 12px;
        font-size: 20px;
        font-weight: bold;
        color: #495057;
      }
      
      .empty-description {
        margin: 0 0 24px;
        font-size: 15px;
        color: #6c757d;
        max-width: 400px;
      }
      
      .el-button {
        font-weight: 500;
        
        .el-icon {
          margin-right: 6px;
        }
      }
    }
    
    .error-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      height: 400px;
      text-align: center;
      
      .error-icon {
        color: #f56c6c;
        margin-bottom: 20px;
      }
      
      .error-title {
        margin: 0 0 12px;
        font-size: 20px;
        font-weight: bold;
        color: #dc3545;
      }
      
      .error-description {
        margin: 0 0 24px;
        font-size: 15px;
        color: #6c757d;
        max-width: 400px;
      }
      
      .el-button-group {
        .el-button {
          font-weight: 500;
          
          .el-icon {
            margin-right: 6px;
          }
        }
      }
    }
    
    .main-content {
      .welcome-message {
        text-align: center;
        padding: 60px 20px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        
        h3 {
          margin: 0 0 16px;
          font-size: 28px;
          font-weight: bold;
          color: #1e90ff;
        }
        
        p {
          margin: 0;
          font-size: 18px;
          color: #666;
        }
      }
    }
  }
  
  .floating-actions {
    position: fixed;
    bottom: 32px;
    right: 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    z-index: 800;
    
    .floating-btn {
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      transition: transform 0.2s, box-shadow 0.2s;
      
      &:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
      }
      
      .el-icon {
        font-size: 20px;
      }
    }
  }
}

// 动画
@keyframes spin {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 768px) {
  .app-main {
    &.with-sidebar {
      margin-left: 64px;
    }
    
    .page-header {
      flex-direction: column;
      align-items: flex-start;
      padding: 16px 20px;
      
      .page-title-container {
        margin-bottom: 16px;
        
        .page-title {
          font-size: 20px;
          margin-bottom: 4px;
        }
        
        .page-description {
          font-size: 14px;
        }
      }
    }
    
    .content-container {
      padding: 16px 20px;
    }
    
    .floating-actions {
      bottom: 20px;
      right: 20px;
      gap: 12px;
      
      .floating-btn {
        width: 48px;
        height: 48px;
        
        .el-icon {
          font-size: 18px;
        }
      }
    }
  }
}
</style>