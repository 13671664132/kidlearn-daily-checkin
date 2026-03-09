import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface LearningPlan {
  id: string
  subject: 'math' | 'chinese' | 'english' | 'science'
  title: string
  description: string
  videoUrl: string
  duration: number // 分钟
  difficulty: 'easy' | 'medium' | 'hard'
  status: 'pending' | 'in_progress' | 'completed'
  completedAt?: string
  points: number
}

export interface CalendarDay {
  date: string // YYYY-MM-DD
  totalPlans: number
  completedPlans: number
  plans: LearningPlan[]
}

export interface TodayLearning {
  date: string
  plans: LearningPlan[]
  dailyGoal: number // 分钟
}

export const useLearningStore = defineStore('learning', () => {
  // 状态
  const calendarDays = ref<CalendarDay[]>([])
  const todayLearning = ref<TodayLearning>({
    date: new Date().toISOString().split('T')[0],
    plans: [],
    dailyGoal: 60
  })
  const activePlan = ref<LearningPlan | null>(null)
  const timerStart = ref<Date | null>(null)

  // getters
  const todayCompletionRate = computed(() => {
    const total = todayLearning.value.plans.length
    if (total === 0) return 0
    const completed = todayLearning.value.plans.filter(p => p.status === 'completed').length
    return Math.round((completed / total) * 100)
  })

  const totalLearningTime = computed(() => {
    return todayLearning.value.plans
      .filter(p => p.status === 'completed')
      .reduce((sum, plan) => sum + plan.duration, 0)
  })

  const remainingTime = computed(() => {
    return Math.max(0, todayLearning.value.dailyGoal - totalLearningTime.value)
  })

  // actions
  const fetchCalendar = async (month: string) => {
    // TODO: 调用API获取日历数据
    console.log('获取日历数据', month)
    
    // 模拟数据
    calendarDays.value = Array.from({ length: 30 }, (_, i) => ({
      date: `${month}-${(i + 1).toString().padStart(2, '0')}`,
      totalPlans: Math.floor(Math.random() * 5) + 1,
      completedPlans: Math.floor(Math.random() * 5),
      plans: []
    }))
  }

  const fetchTodayPlans = async () => {
    // TODO: 调用API获取今日计划
    console.log('获取今日计划')
    
    // 模拟数据
    const subjects: ('math' | 'chinese' | 'english' | 'science')[] = ['math', 'chinese', 'english', 'science']
    todayLearning.value.plans = subjects.map((subject, idx) => ({
      id: `plan-${idx + 1}`,
      subject,
      title: `${subject === 'math' ? '数学' : subject === 'chinese' ? '语文' : subject === 'english' ? '英语' : '科学'}学习`,
      description: `${subject === 'math' ? '三年级数学：三位数加减法' : subject === 'chinese' ? '二年级语文：生字认读' : subject === 'english' ? '英语单词记忆' : '科学小实验'}`,
      videoUrl: '',
      duration: [20, 25, 30, 15][idx],
      difficulty: idx === 0 ? 'hard' : idx === 3 ? 'easy' : 'medium',
      status: idx < 2 ? 'completed' : 'pending',
      points: [15, 10, 10, 8][idx]
    }))
  }

  const startLearning = async (planId: string) => {
    // TODO: 调用API开始学习
    console.log('开始学习', planId)
    
    const plan = todayLearning.value.plans.find(p => p.id === planId)
    if (plan) {
      activePlan.value = plan
      timerStart.value = new Date()
      plan.status = 'in_progress'
    }
  }

  const completeLearning = async (planId: string) => {
    // TODO: 调用API完成学习
    console.log('完成学习', planId)
    
    const plan = todayLearning.value.plans.find(p => p.id === planId)
    if (plan) {
      plan.status = 'completed'
      plan.completedAt = new Date().toISOString()
      activePlan.value = null
      timerStart.value = null
      
      // 更新积分
      // 这里实际应该调用积分store
    }
  }

  const addPlan = async (planData: Partial<LearningPlan>) => {
    // TODO: 调用API添加计划
    console.log('添加计划', planData)
    return Promise.resolve()
  }

  const updatePlanStatus = (planId: string, status: LearningPlan['status']) => {
    const plan = todayLearning.value.plans.find(p => p.id === planId)
    if (plan) {
      plan.status = status
    }
  }

  return {
    // 状态
    calendarDays,
    todayLearning,
    activePlan,
    timerStart,
    
    // getters
    todayCompletionRate,
    totalLearningTime,
    remainingTime,
    
    // actions
    fetchCalendar,
    fetchTodayPlans,
    startLearning,
    completeLearning,
    addPlan,
    updatePlanStatus
  }
})