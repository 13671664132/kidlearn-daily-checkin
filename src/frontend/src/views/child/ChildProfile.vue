<template>
  <div class="child-profile">
    <div class="profile-header">
      <h1><el-icon><Trophy /></el-icon> 我的等级</h1>
      <p>查看你的奥特曼等级和成就！</p>
    </div>
    
    <div class="profile-container">
      <!-- 等级信息区域 -->
      <el-card class="profile-card">
        <div class="profile-placeholder">
          <el-icon size="80"><Trophy /></el-icon>
          <h3>个人等级模块开发中</h3>
          <p>这里将显示个人等级详情、成就徽章和学习统计数据</p>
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
import { Trophy } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/child/home')
}
</script>

<style scoped lang="scss">
.child-profile {
  padding: 20px;
  
  .profile-header {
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
  
  .profile-container {
    max-width: 1200px;
    margin: 0 auto 40px;
    
    .profile-card {
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .profile-placeholder {
        text-align: center;
        
        .el-icon {
          color: #ffd700;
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