<template>
  <div class="parent-dashboard">
    <div class="dashboard-header">
      <h1><el-icon><DataBoard /></el-icon> 家长仪表盘</h1>
      <p>查看和管理孩子的学习进度</p>
    </div>
    
    <div class="dashboard-container">
      <!-- 仪表盘内容区域 -->
      <el-card class="dashboard-card">
        <div class="dashboard-placeholder">
          <el-icon size="80"><DataBoard /></el-icon>
          <h3>家长仪表盘开发中</h3>
          <p>这里将显示家长管理功能，包括孩子学习报告、进度监控和积分管理</p>
        </div>
      </el-card>
    </div>
    
    <div class="quick-actions">
      <el-button @click="goHome">返回首页</el-button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { DataBoard } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}
</script>

<style scoped lang="scss">
.parent-dashboard {
  padding: 20px;
  
  .dashboard-header {
    text-align: center;
    margin-bottom: 40px;
    
    h1 {
      font-size: 2.5rem;
      color: #333;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 12px;
      margin-bottom: 16px;
    }
    
    p {
      font-size: 1.2rem;
      color: #666;
      margin: 0;
    }
  }
  
  .dashboard-container {
    max-width: 1200px;
    margin: 0 auto 40px;
    
    .dashboard-card {
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .dashboard-placeholder {
        text-align: center;
        
        .el-icon {
          color: #9C27B0;
          margin-bottom: 24px;
        }
        
        h3 {
          font-size: 1.8rem;
          color: #333;
          margin-bottom: 12px;
        }
        
        p {
          font-size: 1.1rem;
          color: #666;
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.6;
        }
      }
    }
  }
  
  .quick-actions {
    text-align: center;
  }
}
</style>