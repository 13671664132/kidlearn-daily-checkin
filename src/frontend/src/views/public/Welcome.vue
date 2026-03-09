<template>
  <div class="welcome-page">
    <!-- 英雄区域 -->
    <section class="hero-section">
      <div class="hero-content">
        <div class="hero-title">
          <h1 class="gradient-text">欢迎来到儿童学习打卡乐园</h1>
          <p class="hero-subtitle">让学习变得有趣，让进步看得见！</p>
        </div>
        
        <div class="hero-image">
          <div class="floating-ultraman">
            <el-icon size="120"><StarFilled /></el-icon>
          </div>
        </div>
      </div>
      
      <div class="hero-actions">
        <el-button type="primary" size="large" round @click="goToLogin">
          <el-icon><User /></el-icon>
          立即开始
        </el-button>
        <el-button size="large" round @click="scrollToFeatures">
          <el-icon><InfoFilled /></el-icon>
          了解更多
        </el-button>
      </div>
    </section>
    
    <!-- 功能特色 -->
    <section class="features-section" id="features">
      <h2 class="section-title">为什么选择我们的学习打卡系统？</h2>
      
      <div class="features-grid">
        <div class="feature-card" v-for="feature in features" :key="feature.title">
          <div class="feature-icon" :style="{ backgroundColor: feature.color }">
            <el-icon :size="32"><component :is="feature.icon" /></el-icon>
          </div>
          <h3 class="feature-title">{{ feature.title }}</h3>
          <p class="feature-description">{{ feature.description }}</p>
        </div>
      </div>
    </section>
    
    <!-- 学习系统 -->
    <section class="learning-system">
      <h2 class="section-title">创新的学习系统</h2>
      
      <div class="system-cards">
        <div class="system-card">
          <div class="system-header">
            <el-icon class="system-icon" size="40"><Calendar /></el-icon>
            <h3>日历学习计划</h3>
          </div>
          <ul class="system-features">
            <li>每日学习任务清晰可见</li>
            <li>完成状态颜色标记</li>
            <li>学习进度一目了然</li>
          </ul>
        </div>
        
        <div class="system-card">
          <div class="system-header">
            <el-icon class="system-icon" size="40"><Trophy /></el-icon>
            <h3>奥特曼等级体系</h3>
          </div>
          <ul class="system-features">
            <li>10个奥特曼等级等你挑战</li>
            <li>积分兑换等级提升</li>
            <li>专属奖励和荣誉</li>
          </ul>
        </div>
        
        <div class="system-card">
          <div class="system-header">
            <el-icon class="system-icon" size="40"><Notebook /></el-icon>
            <h3>英语单词本</h3>
          </div>
          <ul class="system-features">
            <li>记忆曲线科学复习</li>
            <li>发音默写模式</li>
            <li>照片识别单词</li>
          </ul>
        </div>
        
        <div class="system-card">
          <div class="system-header">
            <el-icon class="system-icon" size="40"><UserFilled /></el-icon>
            <h3>家长管理系统</h3>
          </div>
          <ul class="system-features">
            <li>多儿童账户管理</li>
            <li>学习进度监控</li>
            <li>灵活积分设置</li>
          </ul>
        </div>
      </div>
    </section>
    
    <!-- 召唤行动 -->
    <section class="cta-section">
      <div class="cta-content">
        <h2 class="cta-title">准备好开始学习冒险了吗？</h2>
        <p class="cta-description">加入成千上万的小朋友，一起在学习打卡乐园中成长进步</p>
        
        <div class="cta-stats">
          <div class="stat-item">
            <span class="stat-number">10+</span>
            <span class="stat-label">学习等级</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">4</span>
            <span class="stat-label">大学科</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">100+</span>
            <span class="stat-label">英语单词</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">24/7</span>
            <span class="stat-label">随时学习</span>
          </div>
        </div>
        
        <div class="cta-actions">
          <el-button type="primary" size="large" @click="goToRegister">
            <el-icon><UserPlus /></el-icon>
            免费注册
          </el-button>
          <el-button size="large" @click="goToLogin">
            <el-icon><Login /></el-icon>
            已有账号登录
          </el-button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import {
  StarFilled,
  User,
  InfoFilled,
  Calendar,
  Trophy,
  Notebook,
  UserFilled,
  UserPlus,
  Login,
  VideoPlay,
  Clock,
  Award,
  Heart
} from '@element-plus/icons-vue'

const router = useRouter()

const features = [
  {
    icon: VideoPlay,
    title: '游戏化学习',
    description: '将学习变成游戏，积分、等级、奖励系统激发学习兴趣',
    color: '#4FC3F7'
  },
  {
    icon: Calendar,
    title: '智能计划',
    description: '个性化日历学习计划，每日任务清晰，进度可视化',
    color: '#4CAF50'
  },
  {
    icon: Clock,
    title: '科学记忆',
    description: '基于艾宾浩斯遗忘曲线的单词记忆系统，高效持久',
    color: '#FF9800'
  },
  {
    icon: Award,
    title: '奥特曼等级',
    description: '10个奥特曼等级挑战，从小战士成长为奥特曼王者',
    color: '#9C27B0'
  },
  {
    icon: Notebook,
    title: '单词本',
    description: '支持文本导入和照片识别，发音默写多种学习模式',
    color: '#2196F3'
  },
  {
    icon: Heart,
    title: '家长监护',
    description: '多儿童账户管理，学习进度监控，灵活积分设置',
    color: '#F44336'
  }
]

const goToLogin = () => {
  router.push('/login')
}

const goToRegister = () => {
  router.push('/register')
}

const scrollToFeatures = () => {
  const featuresSection = document.getElementById('features')
  if (featuresSection) {
    featuresSection.scrollIntoView({ behavior: 'smooth' })
  }
}
</script>

<style scoped lang="scss">
.welcome-page {
  min-height: 100vh;
  background: linear-gradient(180deg, #f5f7fa 0%, #e3e8f0 100%);
  
  .hero-section {
    padding: 80px 32px;
    text-align: center;
    background: linear-gradient(135deg, rgba(30, 144, 255, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%);
    
    .hero-content {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 60px;
      max-width: 1200px;
      margin: 0 auto 40px;
      
      .hero-title {
        flex: 1;
        text-align: left;
        
        .gradient-text {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #1e90ff 0%, #ff9800 50%, #4CAF50 100%);
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          margin-bottom: 20px;
          line-height: 1.2;
        }
        
        .hero-subtitle {
          font-size: 1.5rem;
          color: #666;
          margin-bottom: 0;
        }
      }
      
      .hero-image {
        flex: 0 0 auto;
        
        .floating-ultraman {
          color: #ffd700;
          animation: float 3s ease-in-out infinite;
          filter: drop-shadow(0 4px 12px rgba(255, 215, 0, 0.3));
        }
      }
    }
    
    .hero-actions {
      display: flex;
      gap: 16px;
      justify-content: center;
      
      .el-button {
        font-size: 18px;
        padding: 20px 40px;
        
        .el-icon {
          margin-right: 8px;
        }
      }
    }
  }
  
  .features-section {
    padding: 80px 32px;
    background: white;
    
    .section-title {
      text-align: center;
      margin-bottom: 60px;
      color: #333;
    }
    
    .features-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 32px;
      max-width: 1200px;
      margin: 0 auto;
      
      .feature-card {
        background: #f8f9fa;
        border-radius: 20px;
        padding: 32px;
        text-align: center;
        transition: transform 0.3s, box-shadow 0.3s;
        
        &:hover {
          transform: translateY(-8px);
          box-shadow: 0 12px 32px rgba(0, 0, 0, 0.1);
        }
        
        .feature-icon {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 20px;
          color: white;
        }
        
        .feature-title {
          font-size: 1.5rem;
          margin-bottom: 12px;
          color: #333;
        }
        
        .feature-description {
          color: #666;
          line-height: 1.6;
        }
      }
    }
  }
  
  .learning-system {
    padding: 80px 32px;
    background: linear-gradient(135deg, rgba(76, 175, 80, 0.05) 0%, rgba(33, 150, 243, 0.05) 100%);
    
    .section-title {
      text-align: center;
      margin-bottom: 60px;
      color: #333;
    }
    
    .system-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 24px;
      max-width: 1200px;
      margin: 0 auto;
      
      .system-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        transition: transform 0.3s;
        
        &:hover {
          transform: translateY(-4px);
        }
        
        .system-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 20px;
          
          .system-icon {
            color: #1e90ff;
          }
          
          h3 {
            margin: 0;
            font-size: 1.25rem;
            color: #333;
          }
        }
        
        .system-features {
          list-style: none;
          padding: 0;
          
          li {
            padding: 8px 0;
            color: #666;
            border-bottom: 1px solid #f0f0f0;
            
            &:last-child {
              border-bottom: none;
            }
            
            &:before {
              content: '✓';
              color: #4CAF50;
              font-weight: bold;
              margin-right: 8px;
            }
          }
        }
      }
    }
  }
  
  .cta-section {
    padding: 80px 32px;
    background: linear-gradient(135deg, #1e90ff 0%, #0d6efd 100%);
    color: white;
    text-align: center;
    
    .cta-content {
      max-width: 800px;
      margin: 0 auto;
      
      .cta-title {
        font-size: 2.5rem;
        margin-bottom: 20px;
        color: white;
      }
      
      .cta-description {
        font-size: 1.25rem;
        margin-bottom: 40px;
        opacity: 0.9;
      }
      
      .cta-stats {
        display: flex;
        justify-content: center;
        gap: 60px;
        margin: 40px 0 60px;
        
        .stat-item {
          display: flex;
          flex-direction: column;
          
          .stat-number {
            font-size: 3rem;
            font-weight: bold;
            line-height: 1;
          }
          
          .stat-label {
            font-size: 1.1rem;
            margin-top: 8px;
            opacity: 0.9;
          }
        }
      }
      
      .cta-actions {
        display: flex;
        gap: 16px;
        justify-content: center;
        
        .el-button {
          font-size: 18px;
          padding: 20px 40px;
          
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
            border: 2px solid rgba(255, 255, 255, 0.3);
            
            &:hover {
              background: rgba(255, 255, 255, 0.1);
            }
          }
          
          .el-icon {
            margin-right: 8px;
          }
        }
      }
    }
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-20px);
  }
}

@media (max-width: 768px) {
  .welcome-page {
    .hero-section {
      padding: 40px 20px;
      
      .hero-content {
        flex-direction: column;
        gap: 30px;
        
        .hero-title {
          text-align: center;
          
          .gradient-text {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }
        }
      }
      
      .hero-actions {
        flex-direction: column;
        align-items: center;
        
        .el-button {
          width: 100%;
          max-width: 300px;
        }
      }
    }
    
    .features-section {
      padding: 40px 20px;
    }
    
    .learning-system {
      padding: 40px 20px;
    }
    
    .cta-section {
      padding: 40px 20px;
      
      .cta-content {
        .cta-title {
          font-size: 2rem;
        }
        
        .cta-stats {
          flex-wrap: wrap;
          gap: 30px;
          
          .stat-item {
            flex: 0 0 calc(50% - 15px);
            
            .stat-number {
              font-size: 2.5rem;
            }
          }
        }
        
        .cta-actions {
          flex-direction: column;
          align-items: center;
          
          .el-button {
            width: 100%;
            max-width: 300px;
          }
        }
      }
    }
  }
}
</style>