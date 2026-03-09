<template>
  <div class="child-calendar">
    <div class="calendar-header">
      <h1><el-icon><Calendar /></el-icon> 学习日历</h1>
      <p>查看你的学习进度，坚持每天打卡！</p>
    </div>
    
    <div class="calendar-container">
      <!-- 日历组件将在这里实现 -->
      <el-card class="calendar-card">
        <div class="calendar-placeholder">
          <el-icon size="80"><Calendar /></el-icon>
          <h3>日历视图开发中</h3>
          <p>这里将显示月度学习日历，包含每日学习任务完成状态</p>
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
import { Calendar } from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/child/home')
}
</script>

<style scoped lang="scss">
.child-calendar {
  padding: 20px;
  
  .calendar-header {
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
  
  .calendar-container {
    max-width: 1200px;
    margin: 0 auto 40px;
    
    .calendar-card {
      min-height: 500px;
      display: flex;
      align-items: center;
      justify-content: center;
      
      .calendar-placeholder {
        text-align: center;
        
        .el-icon {
          color: #1e90ff;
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