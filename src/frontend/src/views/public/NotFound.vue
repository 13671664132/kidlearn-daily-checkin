<template>
  <div class="not-found-page">
    <div class="error-container">
      <!-- 404数字显示 -->
      <div class="error-number">
        <span class="digit">4</span>
        <div class="ultraman-icon">
          <el-icon size="120"><StarFilled /></el-icon>
        </div>
        <span class="digit">4</span>
      </div>
      
      <!-- 错误信息 -->
      <div class="error-content">
        <h1 class="error-title">页面不见啦！</h1>
        <p class="error-description">
          奥特曼说这个页面可能被怪兽藏起来了，<br>
          让我们回到安全的学习乐园吧！
        </p>
        
        <!-- 操作按钮 -->
        <div class="action-buttons">
          <el-button 
            type="primary" 
            size="large" 
            @click="goHome"
            class="home-button"
          >
            <el-icon><HomeFilled /></el-icon>
            返回首页
          </el-button>
          
          <el-button 
            size="large" 
            @click="goBack"
            class="back-button"
          >
            <el-icon><ArrowLeft /></el-icon>
            返回上一页
          </el-button>
        </div>
        
        <!-- 提示信息 -->
        <div class="hint-section">
          <el-alert
            title="学习小贴士"
            type="info"
            :closable="false"
            show-icon
          >
            <p class="hint-text">
              如果你经常遇到这个页面，可以告诉爸爸妈妈检查一下网络连接哦！
            </p>
          </el-alert>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  StarFilled,
  HomeFilled,
  ArrowLeft
} from '@element-plus/icons-vue'

const router = useRouter()

const goHome = () => {
  router.push('/')
}

const goBack = () => {
  router.go(-1)
}
</script>

<style scoped lang="scss">
.not-found-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  padding: 20px;
  
  .error-container {
    text-align: center;
    max-width: 800px;
    width: 100%;
    
    .error-number {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 30px;
      margin-bottom: 40px;
      
      .digit {
        font-size: 10rem;
        font-weight: bold;
        color: #1e90ff;
        text-shadow: 4px 4px 0 rgba(30, 144, 255, 0.2);
        line-height: 1;
      }
      
      .ultraman-icon {
        color: #ffd700;
        animation: spin 2s infinite;
        filter: drop-shadow(0 4px 12px rgba(255, 215, 0, 0.3));
      }
    }
    
    .error-content {
      .error-title {
        font-size: 2.8rem;
        color: #333;
        margin-bottom: 20px;
        font-weight: bold;
      }
      
      .error-description {
        font-size: 1.3rem;
        color: #666;
        line-height: 1.6;
        margin-bottom: 40px;
      }
      
      .action-buttons {
        display: flex;
        gap: 16px;
        justify-content: center;
        margin-bottom: 40px;
        
        .home-button,
        .back-button {
          padding: 18px 36px;
          font-size: 1.1rem;
          font-weight: bold;
          
          .el-icon {
            margin-right: 8px;
          }
        }
      }
      
      .hint-section {
        max-width: 500px;
        margin: 0 auto;
        
        .hint-text {
          font-size: 0.95rem;
          line-height: 1.4;
          margin: 8px 0 0;
        }
      }
    }
  }
}

// 旋转动画
@keyframes spin {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(180deg) scale(1.1);
  }
  100% {
    transform: rotate(360deg) scale(1);
  }
}

@media (max-width: 768px) {
  .not-found-page {
    .error-container {
      .error-number {
        gap: 15px;
        
        .digit {
          font-size: 6rem;
        }
        
        .ultraman-icon {
          font-size: 80px;
        }
      }
      
      .error-content {
        .error-title {
          font-size: 2rem;
        }
        
        .error-description {
          font-size: 1.1rem;
        }
        
        .action-buttons {
          flex-direction: column;
          
          .home-button,
          .back-button {
            width: 100%;
          }
        }
      }
    }
  }
}
</style>