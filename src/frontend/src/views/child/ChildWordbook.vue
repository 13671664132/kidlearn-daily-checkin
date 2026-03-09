<template>
  <div class="child-wordbook">
    <div class="wordbook-header">
      <h1><el-icon><Notebook /></el-icon> 英语单词本</h1>
      <p>科学记忆，轻松掌握英语单词！</p>
    </div>
    
    <div class="wordbook-container">
      <!-- 单词本内容区域 -->
      <el-card class="wordbook-card">
        <div class="wordbook-placeholder">
          <el-icon size="80"><Notebook /></el-icon>
          <h3>单词本模块开发中</h3>
          <p>这里将显示英语单词本功能，支持单词导入、记忆曲线复习和发音默写</p>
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
import { Notebook } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/child/home')
}
</script>

<style scoped lang="scss">
.child-wordbook {
  padding: 20px;
  
  .wordbook-header {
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
  
  .wordbook-container {
    max-width: 1200px;
    margin: 0 auto 40px;
    
    .wordbook-card {
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .wordbook-placeholder {
        text-align: center;
        
        .el-icon {
          color: #2196F3;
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