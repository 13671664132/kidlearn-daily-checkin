import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface LevelInfo {
  level: number
  name: string
  pointsRequired: number
  image: string
  description: string
  unlockReward: string
}

export interface PointsTransaction {
  id: string
  date: string
  points: number
  type: 'earn' | 'deduct' | 'reward'
  reason: string
  planId?: string
}

export interface UltramanLevel {
  level: number
  name: string
  pointsRequired: number
  color: string
  description: string
  abilities: string[]
}

export const usePointsStore = defineStore('points', () => {
  // 奥特曼等级体系数据
  const ultramanLevels = ref<UltramanLevel[]>([
    {
      level: 1,
      name: '见习奥特曼',
      pointsRequired: 0,
      color: '#4FC3F7',
      description: '刚刚获得奥特曼力量，开始学习之旅',
      abilities: ['基础学习打卡', '每日积分获取']
    },
    {
      level: 2,
      name: '奥特曼新星',
      pointsRequired: 100,
      color: '#29B6F6',
      description: '掌握基本学习技能，能够独立完成简单任务',
      abilities: ['解锁数学挑战', '获得学习徽章']
    },
    {
      level: 3,
      name: '奥特曼战士',
      pointsRequired: 300,
      color: '#039BE5',
      description: '成为真正的奥特曼战士，可以应对中等难度挑战',
      abilities: ['解锁英语单词本', '获得特效动画']
    },
    {
      level: 4,
      name: '奥特曼勇者',
      pointsRequired: 600,
      color: '#0288D1',
      description: '勇敢面对学习困难，展现奥特曼的勇气',
      abilities: ['解锁科学实验', '获得特殊主题']
    },
    {
      level: 5,
      name: '奥特曼精英',
      pointsRequired: 1000,
      color: '#0277BD',
      description: '学习能力突出，成为奥特曼精英队员',
      abilities: ['解锁隐藏关卡', '获得高级徽章']
    },
    {
      level: 6,
      name: '奥特曼队长',
      pointsRequired: 1500,
      color: '#01579B',
      description: '领导学习小队，帮助其他小朋友进步',
      abilities: ['解锁队长特权', '获得队长标志']
    },
    {
      level: 7,
      name: '奥特曼英雄',
      pointsRequired: 2100,
      color: '#FF9800',
      description: '成为学习英雄，克服重重困难',
      abilities: ['解锁英雄模式', '获得英雄披风']
    },
    {
      level: 8,
      name: '奥特曼传奇',
      pointsRequired: 2800,
      color: '#FF5722',
      description: '创造学习传奇，达到新的高度',
      abilities: ['解锁传奇挑战', '获得传奇称号']
    },
    {
      level: 9,
      name: '奥特曼守护者',
      pointsRequired: 3600,
      color: '#D32F2F',
      description: '守护学习之光，成为知识守护者',
      abilities: ['解锁守护者技能', '获得守护者勋章']
    },
    {
      level: 10,
      name: '奥特曼王者',
      pointsRequired: 4500,
      color: '#B71C1C',
      description: '达到学习巅峰，成为真正的奥特曼王者',
      abilities: ['解锁王者特权', '获得王者冠冕']
    }
  ])

  // 状态
  const currentPoints = ref(150) // 模拟当前积分
  const currentLevel = ref(3) // 模拟当前等级
  const transactions = ref<PointsTransaction[]>([])
  const streakDays = ref(7) // 连续打卡天数

  // getters
  const currentLevelInfo = computed(() => 
    ultramanLevels.value.find(level => level.level === currentLevel.value)
  )

  const nextLevelInfo = computed(() => 
    ultramanLevels.value.find(level => level.level === currentLevel.value + 1)
  )

  const progressToNextLevel = computed(() => {
    const current = currentPoints.value
    const currentLevelInfo = ultramanLevels.value.find(l => l.level === currentLevel.value)
    const nextLevelInfo = ultramanLevels.value.find(l => l.level === currentLevel.value + 1)
    
    if (!currentLevelInfo || !nextLevelInfo) return 0
    
    const range = nextLevelInfo.pointsRequired - currentLevelInfo.pointsRequired
    const progress = current - currentLevelInfo.pointsRequired
    
    return Math.min(Math.round((progress / range) * 100), 100)
  })

  const levelBadgeColor = computed(() => {
    const level = currentLevelInfo.value
    return level ? level.color : '#4FC3F7'
  })

  // actions
  const earnPoints = (points: number, reason: string, planId?: string) => {
    const transaction: PointsTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString(),
      points,
      type: 'earn',
      reason,
      planId
    }
    
    currentPoints.value += points
    transactions.value.unshift(transaction)
    
    // 检查是否升级
    checkLevelUp()
  }

  const deductPoints = (points: number, reason: string) => {
    const transaction: PointsTransaction = {
      id: `tx-${Date.now()}`,
      date: new Date().toISOString(),
      points: -points,
      type: 'deduct',
      reason
    }
    
    currentPoints.value = Math.max(0, currentPoints.value - points)
    transactions.value.unshift(transaction)
  }

  const checkLevelUp = () => {
    const nextLevel = nextLevelInfo.value
    if (nextLevel && currentPoints.value >= nextLevel.pointsRequired) {
      currentLevel.value = nextLevel.level
      // TODO: 触发升级动画和通知
      return true
    }
    return false
  }

  const getLevelByPoints = (points: number) => {
    for (let i = ultramanLevels.value.length - 1; i >= 0; i--) {
      if (points >= ultramanLevels.value[i].pointsRequired) {
        return ultramanLevels.value[i].level
      }
    }
    return 1
  }

  const updateStreak = (days: number) => {
    streakDays.value = days
  }

  const addStreakDay = () => {
    streakDays.value += 1
  }

  const resetStreak = () => {
    streakDays.value = 0
  }

  return {
    // 状态
    ultramanLevels,
    currentPoints,
    currentLevel,
    transactions,
    streakDays,
    
    // getters
    currentLevelInfo,
    nextLevelInfo,
    progressToNextLevel,
    levelBadgeColor,
    
    // actions
    earnPoints,
    deductPoints,
    checkLevelUp,
    getLevelByPoints,
    updateStreak,
    addStreakDay,
    resetStreak
  }
})