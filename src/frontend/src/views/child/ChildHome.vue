<template>
  <div class="child-home">
    <!-- 顶部欢迎区域 -->
    <div class="welcome-section">
      <div class="welcome-content">
        <h1 class="welcome-title">
          欢迎回来，<span class="child-name">{{ childName }}</span>！
          <el-icon class="welcome-icon"><StarFilled /></el-icon>
        </h1>
        <p class="welcome-subtitle">今天的学习冒险等待着你，一起加油吧！</p>
      </div>
      
      <div class="stats-cards">
        <el-card class="stat-card">
          <template #header>
            <div class="stat-header">
              <el-icon><Calendar /></el-icon>
              <span>连续打卡</span>
            </div>
          </template>
          <div class="stat-content">
            <span class="stat-number">{{ streakDays }}</span>
            <span class="stat-unit">天</span>
          </div>
          <div class="stat-footer">
            <el-progress 
              :percentage="streakPercentage" 
              :color="streakColor"
              :show-text="false"
            />
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <template #header>
            <div class="stat-header">
              <el-icon><Trophy /></el-icon>
              <span>当前积分</span>
            </div>
          </template>
          <div class="stat-content">
            <span class="stat-number">{{ currentPoints }}</span>
            <span class="stat-unit">分</span>
          </div>
          <div class="stat-footer">
            <span class="level-info">Lv.{{ currentLevel }} {{ levelName }}</span>
          </div>
        </el-card>
        
        <el-card class="stat-card">
          <template #header>
            <div class="stat-header">
              <el-icon><Timer /></el-icon>
              <span>今日学习</span>
            </div>
          </template>
          <div class="stat-content">
            <span class="stat-number">{{ completedCount }}</span>
            <span class="stat-unit">/{{ totalPlans }} 项</span>
          </div>
          <div class="stat-footer">
            <el-progress 
              :percentage="completionRate" 
              :color="completionColor"
              :show-text="false"
            />
          </div>
        </el-card>
      </div>
    </div>
    
    <!-- 今日任务区域 -->
    <div class="today-tasks-section">
      <div class="section-header">
        <h2 class="section-title">
          <el-icon><Notebook /></el-icon>
          今日学习任务
        </h2>
        <el-button 
          type="primary" 
          @click="startNextTask"
          :disabled="!hasPendingTasks"
        >
          <el-icon><VideoPlay /></el-icon>
          开始下一个任务
        </el-button>
      </div>
      
      <div class="tasks-grid">
        <div 
          v-for="plan in todayPlans" 
          :key="plan.id"
          class="task-card"
          :class="getTaskCardClass(plan)"
          @click="handleTaskClick(plan)"
        >
          <div class="task-icon">
            <el-icon :size="32"><component :is="getSubjectIcon(plan.subject)" /></el-icon>
          </div>
          
          <div class="task-content">
            <div class="task-header">
              <h3 class="task-title">{{ plan.title }}</h3>
              <el-tag 
                :type="getDifficultyTagType(plan.difficulty)"
                size="small"
                class="difficulty-tag"
              >
                {{ getDifficultyText(plan.difficulty) }}
              </el-tag>
            </div>
            
            <p class="task-description">{{ plan.description }}</p>
            
            <div class="task-meta">
              <span class="task-duration">
                <el-icon><Clock /></el-icon>
                {{ plan.duration }} 分钟
              </span>
              <span class="task-points">
                <el-icon><Star /></el-icon>
                {{ plan.points }} 积分
              </span>
            </div>
            
            <div class="task-status">
              <el-progress 
                v-if="plan.status === 'in_progress'"
                :percentage="calculateProgress(plan)"
                :color="getProgressColor(plan.status)"
                :show-text="false"
                class="task-progress"
              />
              <el-tag 
                v-else
                :type="getStatusTagType(plan.status)"
                class="status-tag"
              >
                {{ getStatusText(plan.status) }}
              </el-tag>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 奥特曼等级区域 -->
    <div class="level-section">
      <h2 class="section-title">
        <el-icon><Trophy /></el-icon>
        奥特曼等级进度
      </h2>
      
      <div class="level-progress">
        <div class="level-info-card">
          <div class="current-level">
            <div class="level-badge" :style="{ background: levelBadgeColor }">
              <span class="level-number">Lv.{{ currentLevel }}</span>
            </div>
            <div class="level-details">
              <h3 class="level-name">{{ levelName }}</h3>
              <p class="level-description">{{ levelDescription }}</p>
            </div>
          </div>
          
          <div class="progress-info">
            <div class="progress-numbers">
              <span class="current-points">{{ currentPoints }}</span>
              <span class="separator">/</span>
              <span class="next-level-points">{{ nextLevelPoints }}</span>
            </div>
            <el-progress 
              :percentage="progressToNextLevel" 
              :color="levelBadgeColor"
              :stroke-width="12"
              class="main-progress"
            />
            <p class="progress-hint">
              还差 <span class="remaining-points">{{ remainingPoints }}</span> 分即可升级到 {{ nextLevelName }}
            </p>
          </div>
        </div>
        
        <div class="level-list">
          <div 
            v-for="level in ultramanLevels" 
            :key="level.level"
            class="level-item"
            :class="{ 
              'current-level': level.level === currentLevel,
              'unlocked-level': level.level <= currentLevel,
              'locked-level': level.level > currentLevel
            }"
            @click="showLevelDetails(level)"
          >
            <div class="level-item-icon" :style="{ backgroundColor: level.color }">
              <el-icon><Star /></el-icon>
            </div>
            <div class="level-item-content">
              <h4 class="level-item-name">{{ level.name }}</h4>
              <p class="level-item-points">{{ level.pointsRequired }} 分</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 快速操作区域 -->
    <div class="quick-actions-section">
      <h2 class="section-title">快速操作</h2>
      
      <div class="action-buttons">
        <el-button 
          type="primary" 
          size="large"
          @click="goToCalendar"
          class="action-button"
        >
          <el-icon><Calendar /></el-icon>
          查看学习日历
        </el-button>
        
        <el-button 
          type="success" 
          size="large"
          @click="goToWordbook"
          class="action-button"
        >
          <el-icon><Notebook /></el-icon>
          打开英语单词本
        </el-button>
        
        <el-button 
          type="warning" 
          size="large"
          @click="showRewards"
          class="action-button"
        >
          <el-icon><Gift /></el-icon>
          查看我的奖励
        </el-button>
        
        <el-button 
          type="info" 
          size="large"
          @click="goToProfile"
          class="action-button"
        >
          <el-icon><User /></el-icon>
          个人资料设置
        </el-button>
      </div>
    </div>
    
    <!-- 学习提示浮窗 -->
    <div class="learning-tips">
      <el-card class="tip-card">
        <template #header>
          <div class="tip-header">
            <el-icon><Lightbulb /></el-icon>
            <span>学习小贴士</span>
          </div>
        </template>
        <p class="tip-content">
          每天坚持学习30分钟，连续打卡7天可获得额外奖励哦！
        </p>
      </el-card>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { useLearningStore } from '@/stores/learning'
import { usePointsStore } from '@/stores/points'
import {
  StarFilled,
  Calendar,
  Trophy,
  Timer,
  Notebook,
  VideoPlay,
  Clock,
  Star,
  Gift,
  User,
  Lightbulb,
  DataAnalysis,
  EditPen,
  ChatLineSquare,
  Experiment
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()
const learningStore = useLearningStore()
const pointsStore = usePointsStore()

// 加载数据
onMounted(async () => {
  await learningStore.fetchTodayPlans()
})

// 计算属性
const childName = computed(() => {
  if (userStore.userInfo && userStore.isChild) {
    return (userStore.userInfo as any).name
  }
  return '小朋友'
})

const streakDays = computed(() => pointsStore.streakDays)
const streakPercentage = computed(() => Math.min((streakDays.value / 30) * 100, 100))
const streakColor = computed(() => {
  if (streakDays.value >= 30) return '#4CAF50'
  if (streakDays.value >= 15) return '#FF9800'
  return '#2196F3'
})

const currentPoints = computed(() => pointsStore.currentPoints)
const currentLevel = computed(() => pointsStore.currentLevel)
const levelName = computed(() => pointsStore.currentLevelInfo?.name || '')
const levelDescription = computed(() => pointsStore.currentLevelInfo?.description || '')

const todayPlans = computed(() => learningStore.todayLearning.plans)
const totalPlans = computed(() => todayPlans.value.length)
const completedCount = computed(() => todayPlans.value.filter(p => p.status === 'completed').length)
const completionRate = computed(() => totalPlans.value > 0 ? Math.round((completedCount.value / totalPlans.value) * 100) : 0)
const completionColor = computed(() => {
  if (completionRate.value >= 80) return '#4CAF50'
  if (completionRate.value >= 50) return '#FF9800'
  return '#2196F3'
})

const hasPendingTasks = computed(() => todayPlans.value.some(p => p.status !== 'completed'))

const ultramanLevels = computed(() => pointsStore.ultramanLevels)
const levelBadgeColor = computed(() => pointsStore.levelBadgeColor)
const nextLevelInfo = computed(() => pointsStore.nextLevelInfo)
const nextLevelName = computed(() => nextLevelInfo.value?.name || '')
const nextLevelPoints = computed(() => nextLevelInfo.value?.pointsRequired || 0)
const progressToNextLevel = computed(() => pointsStore.progressToNextLevel)
const remainingPoints = computed(() => Math.max(0, nextLevelPoints.value - currentPoints.value))

// 方法
const getSubjectIcon = (subject: string) => {
  const icons: Record<string, any> = {
    math: DataAnalysis,
    chinese: EditPen,
    english: ChatLineSquare,
    science: Experiment
  }
  return icons[subject] || Notebook
}

const getDifficultyText = (difficulty: string) => {
  const texts: Record<string, string> = {
    easy: '简单',
    medium: '中等',
    hard: '挑战'
  }
  return texts[difficulty] || difficulty
}

const getDifficultyTagType = (difficulty: string) => {
  const types: Record<string, string> = {
    easy: 'success',
    medium: 'warning',
    hard: 'danger'
  }
  return types[difficulty] || 'info'
}

const getStatusText = (status: string) => {
  const texts: Record<string, string> = {
    pending: '待开始',
    in_progress: '进行中',
    completed: '已完成'
  }
  return texts[status] || status
}

const getStatusTagType = (status: string) => {
  const types: Record<string, string> = {
    pending: 'info',
    in_progress: 'warning',
    completed: 'success'
  }
  return types[status] || 'info'
}

const getTaskCardClass = (plan: any) => {
  const classes = []
  classes.push(`${plan.subject}-card`)
  classes.push(`${plan.difficulty}-difficulty`)
  if (plan.status === 'completed') classes.push('completed-task')
  if (plan.status === 'in_progress') classes.push('active-task')
  return classes.join(' ')
}

const calculateProgress = (plan: any) => {
  if (plan.status !== 'in_progress' || !learningStore.timerStart) return 0
  const elapsed = (Date.now() - learningStore.timerStart.getTime()) / 1000 / 60 // 转换为分钟
  return Math.min(Math.round((elapsed / plan.duration) * 100), 100)
}

const getProgressColor = (status: string) => {
  if (status === 'in_progress') return '#FF9800'
  return '#4CAF50'
}

const handleTaskClick = (plan: any) => {
  if (plan.status === 'pending') {
    learningStore.startLearning(plan.id)
  } else if (plan.status === 'in_progress') {
    learningStore.completeLearning(plan.id)
  }
}

const startNextTask = () => {
  const nextTask = todayPlans.value.find(p => p.status === 'pending')
  if (nextTask) {
    handleTaskClick(nextTask)
  }
}

const goToCalendar = () => {
  router.push('/child/calendar')
}

const goToWordbook = () => {
  router.push('/child/wordbook')
}

const showRewards = () => {
  // TODO: 显示奖励页面
  console.log('显示奖励')
}

const goToProfile = () => {
  router.push('/child/profile')
}

const showLevelDetails = (level: any) => {
  // TODO: 显示等级详情对话框
  console.log('显示等级详情', level)
}
</script>

<style scoped lang="scss">
.child-home {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
  
  .welcome-section {
    margin-bottom: 40px;
    
    .welcome-content {
      margin-bottom: 30px;
      
      .welcome-title {
        font-size: 2.5rem;
        color: #333;
        margin-bottom: 12px;
        display: flex;
        align-items: center;
        gap: 12px;
        
        .child-name {
          color: #1e90ff;
          font-weight: bold;
        }
        
        .welcome-icon {
          color: #ffd700;
          animation: bounce 2s infinite;
        }
      }
      
      .welcome-subtitle {
        font-size: 1.2rem;
        color: #666;
        margin: 0;
      }
    }
    
    .stats-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 24px;
      
      .stat-card {
        transition: transform 0.3s, box-shadow 0.3s;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12) !important;
        }
        
        .stat-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          color: #555;
          
          .el-icon {
            color: #1e90ff;
          }
        }
        
        .stat-content {
          display: flex;
          align-items: baseline;
          gap: 6px;
          margin-bottom: 16px;
          
          .stat-number {
            font-size: 2.5rem;
            font-weight: bold;
            color: #333;
          }
          
          .stat-unit {
            font-size: 1rem;
            color: #666;
          }
        }
        
        .stat-footer {
          .level-info {
            font-size: 0.9rem;
            color: #888;
          }
          
          .el-progress {
            :deep(.el-progress-bar) {
              padding-right: 0;
            }
          }
        }
      }
    }
  }
  
  .today-tasks-section {
    background: white;
    border-radius: 20px;
    padding: 32px;
    margin-bottom: 40px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    
    .section-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 30px;
      
      .section-title {
        display: flex;
        align-items: center;
        gap: 12px;
        font-size: 1.8rem;
        color: #333;
        margin: 0;
        
        .el-icon {
          color: #1e90ff;
        }
      }
    }
    
    .tasks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
      gap: 24px;
      
      .task-card {
        background: #f8f9fa;
        border-radius: 16px;
        padding: 20px;
        cursor: pointer;
        transition: all 0.3s;
        border: 2px solid transparent;
        
        &:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
        }
        
        &.active-task {
          border-color: #FF9800;
          background: rgba(255, 152, 0, 0.05);
        }
        
        &.completed-task {
          border-color: #4CAF50;
          background: rgba(76, 175, 80, 0.05);
          opacity: 0.8;
        }
        
        &.math-card {
          .task-icon {
            color: #4CAF50;
          }
        }
        
        &.chinese-card {
          .task-icon {
            color: #FF9800;
          }
        }
        
        &.english-card {
          .task-icon {
            color: #2196F3;
          }
        }
        
        &.science-card {
          .task-icon {
            color: #9C27B0;
          }
        }
        
        .task-icon {
          margin-bottom: 16px;
        }
        
        .task-content {
          .task-header {
            display: flex;
            justify-content: space-between;
            align-items: flex-start;
            margin-bottom: 12px;
            
            .task-title {
              font-size: 1.3rem;
              font-weight: bold;
              color: #333;
              margin: 0;
              flex: 1;
            }
            
            .difficulty-tag {
              font-weight: bold;
            }
          }
          
          .task-description {
            color: #666;
            margin-bottom: 16px;
            line-height: 1.5;
          }
          
          .task-meta {
            display: flex;
            gap: 20px;
            margin-bottom: 16px;
            
            span {
              display: flex;
              align-items: center;
              gap: 6px;
              font-size: 0.9rem;
              color: #888;
              
              .el-icon {
                font-size: 14px;
              }
            }
          }
          
          .task-status {
            .task-progress {
              margin-top: 8px;
            }
            
            .status-tag {
              font-weight: bold;
            }
          }
        }
      }
    }
  }
  
  .level-section {
    background: white;
    border-radius: 20px;
    padding: 32px;
    margin-bottom: 40px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    
    .section-title {
      font-size: 1.8rem;
      color: #333;
      margin-bottom: 30px;
      display: flex;
      align-items: center;
      gap: 12px;
      
      .el-icon {
        color: #ffd700;
      }
    }
    
    .level-progress {
      display: flex;
      gap: 40px;
      
      .level-info-card {
        flex: 1;
        background: linear-gradient(135deg, rgba(30, 144, 255, 0.1) 0%, rgba(255, 152, 0, 0.05) 100%);
        border-radius: 16px;
        padding: 24px;
        
        .current-level {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 30px;
          
          .level-badge {
            width: 80px;
            height: 80px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            
            .level-number {
              font-size: 2rem;
            }
          }
          
          .level-details {
            .level-name {
              font-size: 1.8rem;
              font-weight: bold;
              color: #333;
              margin-bottom: 8px;
            }
            
            .level-description {
              color: #666;
              margin: 0;
              line-height: 1.4;
            }
          }
        }
        
        .progress-info {
          .progress-numbers {
            display: flex;
            align-items: baseline;
            gap: 6px;
            margin-bottom: 12px;
            
            .current-points {
              font-size: 2.2rem;
              font-weight: bold;
              color: #333;
            }
            
            .separator {
              font-size: 1.8rem;
              color: #999;
            }
            
            .next-level-points {
              font-size: 1.5rem;
              color: #888;
            }
          }
          
          .main-progress {
            margin-bottom: 16px;
          }
          
          .progress-hint {
            font-size: 0.9rem;
            color: #666;
            margin: 0;
            
            .remaining-points {
              font-weight: bold;
              color: #1e90ff;
            }
          }
        }
      }
      
      .level-list {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 12px;
        max-height: 400px;
        overflow-y: auto;
        padding-right: 8px;
        
        .level-item {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 16px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s;
          background: #f8f9fa;
          
          &:hover {
            transform: translateX(4px);
            background: rgba(30, 144, 255, 0.1);
          }
          
          &.current-level {
            background: linear-gradient(135deg, rgba(30, 144, 255, 0.15) 0%, rgba(255, 152, 0, 0.1) 100%);
            border: 2px solid #1e90ff;
          }
          
          &.unlocked-level {
            opacity: 1;
          }
          
          &.locked-level {
            opacity: 0.6;
            
            .level-item-icon {
              background-color: #ccc !important;
              color: #999;
            }
          }
          
          .level-item-icon {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            
            .el-icon {
              font-size: 24px;
            }
          }
          
          .level-item-content {
            .level-item-name {
              font-size: 1.1rem;
              font-weight: bold;
              color: #333;
              margin-bottom: 4px;
            }
            
            .level-item-points {
              font-size: 0.9rem;
              color: #666;
              margin: 0;
            }
          }
        }
      }
    }
  }
  
  .quick-actions-section {
    background: white;
    border-radius: 20px;
    padding: 32px;
    margin-bottom: 40px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
    
    .section-title {
      font-size: 1.8rem;
      color: #333;
      margin-bottom: 30px;
    }
    
    .action-buttons {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      
      .action-button {
        height: 60px;
        font-size: 16px;
        font-weight: bold;
        
        .el-icon {
          margin-right: 8px;
        }
      }
    }
  }
  
  .learning-tips {
    .tip-card {
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.1) 0%, rgba(255, 152, 0, 0.05) 100%);
      border: none;
      
      .tip-header {
        display: flex;
        align-items: center;
        gap: 8px;
        color: #333;
        font-weight: bold;
        
        .el-icon {
          color: #ffd700;
        }
      }
      
      .tip-content {
        color: #666;
        margin: 0;
        line-height: 1.5;
      }
    }
  }
}

// 动画
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@media (max-width: 768px) {
  .child-home {
    padding: 10px;
    
    .welcome-section {
      .welcome-content {
        .welcome-title {
          font-size: 1.8rem;
        }
        
        .welcome-subtitle {
          font-size: 1rem;
        }
      }
      
      .stats-cards {
        grid-template-columns: 1fr;
      }
    }
    
    .today-tasks-section,
    .level-section,
    .quick-actions-section {
      padding: 20px;
      
      .tasks-grid {
        grid-template-columns: 1fr;
      }
      
      .level-progress {
        flex-direction: column;
        gap: 20px;
      }
      
      .action-buttons {
        grid-template-columns: 1fr;
      }
    }
  }
}
</style>