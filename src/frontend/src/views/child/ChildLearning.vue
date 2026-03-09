<template>
  <div class="child-learning">
    <div class="learning-header">
      <h1><el-icon><VideoPlay /></el-icon> 开始学习</h1>
      <p>专注学习，完成后获得积分奖励！</p>
    </div>
    
    <div class="learning-container">
      <!-- 学习内容区域 -->
      <el-card class="content-card">
        <div class="content-placeholder">
          <el-icon size="80"><Reading /></el-icon>
          <h3>学习模块开发中</h3>
          <p>这里将显示具体的学习内容，包含视频、文本和互动练习</p>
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
import { VideoPlay, Reading } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/child/home')
}
</script>

<style scoped lang="scss">
.child-learning {
  padding: 20px;
  
  .learning-header {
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
  
  .learning-container {
    max-width: 1200px;
    margin: 0 auto 40px;
    
    .content-card {
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .content-placeholder {
        text-align: center;
        
        .el-icon {
          color: #4CAF50;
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