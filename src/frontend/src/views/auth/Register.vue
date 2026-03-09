<template>
  <div class="register-page">
    <div class="register-container">
      <!-- 左侧说明区域 -->
      <div class="register-info">
        <div class="info-content">
          <!-- Logo和标题 -->
          <div class="info-header">
            <div class="logo">
              <el-icon size="48"><Promotion /></el-icon>
            </div>
            <h1 class="app-name">儿童学习打卡</h1>
          </div>
          
          <!-- 功能介绍 -->
          <div class="features-list">
            <h3 class="features-title">注册后您将获得：</h3>
            
            <div class="feature-item" v-for="feature in features" :key="feature.title">
              <div class="feature-icon" :style="{ backgroundColor: feature.color }">
                <el-icon :size="20"><component :is="feature.icon" /></el-icon>
              </div>
              <div class="feature-content">
                <h4 class="feature-title">{{ feature.title }}</h4>
                <p class="feature-description">{{ feature.description }}</p>
              </div>
            </div>
          </div>
          
          <!-- 统计数据 -->
          <div class="stats-card">
            <h4 class="stats-title">学习打卡乐园数据</h4>
            <div class="stats-grid">
              <div class="stat" v-for="stat in stats" :key="stat.label">
                <span class="stat-number">{{ stat.number }}</span>
                <span class="stat-label">{{ stat.label }}</span>
              </div>
            </div>
          </div>
          
          <!-- 安全保证 -->
          <div class="security-notice">
            <el-icon><Shield /></el-icon>
            <p>我们采用银行级加密技术保护您的数据安全，确保儿童信息安全</p>
          </div>
        </div>
      </div>
      
      <!-- 右侧注册表单区域 -->
      <div class="register-form">
        <div class="form-header">
          <h2 class="form-title">创建您的账户</h2>
          <p class="form-subtitle">选择适合您的角色开始注册</p>
        </div>
        
        <!-- 角色选择 -->
        <div class="role-selection">
          <el-radio-group v-model="registerForm.role" class="role-group">
            <el-radio-button value="child" class="role-button child-role">
              <div class="role-content">
                <el-icon size="32"><User /></el-icon>
                <div class="role-text">
                  <h4>小朋友账户</h4>
                  <p>开始学习打卡之旅</p>
                </div>
              </div>
            </el-radio-button>
            
            <el-radio-button value="parent" class="role-button parent-role">
              <div class="role-content">
                <el-icon size="32"><UserFilled /></el-icon>
                <div class="role-text">
                  <h4>家长账户</h4>
                  <p>管理孩子的学习</p>
                </div>
              </div>
            </el-radio-button>
          </el-radio-group>
        </div>
        
        <!-- 注册表单 -->
        <el-form
          ref="registerFormRef"
          :model="registerForm"
          :rules="registerRules"
          class="register-form-content"
          @submit.prevent="handleRegister"
        >
          <!-- 公共信息 -->
          <div class="form-section">
            <h3 class="section-title">基本信息</h3>
            
            <el-form-item label="用户名" prop="username">
              <el-input
                v-model="registerForm.username"
                placeholder="请输入用户名（3-20个字符）"
                size="large"
                :prefix-icon="User"
              />
              <div class="hint-text">用户名用于登录，建议使用英文或数字</div>
            </el-form-item>
            
            <el-form-item label="电子邮箱" prop="email">
              <el-input
                v-model="registerForm.email"
                placeholder="请输入有效的电子邮箱"
                size="large"
                :prefix-icon="Message"
              />
              <div class="hint-text">用于接收重要通知和密码重置</div>
            </el-form-item>
            
            <el-form-item label="密码" prop="password">
              <el-input
                v-model="registerForm.password"
                type="password"
                placeholder="请输入密码（6-20个字符）"
                size="large"
                :prefix-icon="Lock"
                show-password
              />
              <div class="password-strength">
                <div class="strength-bar" :class="strengthClass"></div>
                <span class="strength-text">{{ strengthText }}</span>
              </div>
            </el-form-item>
            
            <el-form-item label="确认密码" prop="confirmPassword">
              <el-input
                v-model="registerForm.confirmPassword"
                type="password"
                placeholder="请再次输入密码"
                size="large"
                :prefix-icon="Lock"
                show-password
              />
            </el-form-item>
          </div>
          
          <!-- 儿童专属信息 -->
          <div class="form-section" v-if="registerForm.role === 'child'">
            <h3 class="section-title">儿童信息</h3>
            
            <el-form-item label="真实姓名" prop="childName">
              <el-input
                v-model="registerForm.childName"
                placeholder="请输入小朋友的真实姓名"
                size="large"
                :prefix-icon="User"
              />
            </el-form-item>
            
            <el-form-item label="年龄" prop="age">
              <el-input-number
                v-model="registerForm.age"
                :min="3"
                :max="12"
                controls-position="right"
                size="large"
                placeholder="请选择年龄"
              />
            </el-form-item>
            
            <el-form-item label="年级" prop="grade">
              <el-select
                v-model="registerForm.grade"
                placeholder="请选择年级"
                size="large"
                style="width: 100%"
              >
                <el-option label="幼儿园" value="kindergarten" />
                <el-option label="一年级" value="grade1" />
                <el-option label="二年级" value="grade2" />
                <el-option label="三年级" value="grade3" />
                <el-option label="四年级" value="grade4" />
                <el-option label="五年级" value="grade5" />
                <el-option label="六年级" value="grade6" />
              </el-select>
            </el-form-item>
            
            <el-form-item label="家长邀请码" prop="parentCode">
              <el-input
                v-model="registerForm.parentCode"
                placeholder="请输入家长提供的邀请码（可选）"
                size="large"
                :prefix-icon="Key"
              />
              <div class="hint-text">
                如果没有邀请码，系统将为您创建独立账户，家长可后续绑定
              </div>
            </el-form-item>
          </div>
          
          <!-- 家长专属信息 -->
          <div class="form-section" v-if="registerForm.role === 'parent'">
            <h3 class="section-title">家长信息</h3>
            
            <el-form-item label="真实姓名" prop="parentName">
              <el-input
                v-model="registerForm.parentName"
                placeholder="请输入家长的真实姓名"
                size="large"
                :prefix-icon="UserFilled"
              />
            </el-form-item>
            
            <el-form-item label="联系电话" prop="phone">
              <el-input
                v-model="registerForm.phone"
                placeholder="请输入联系电话"
                size="large"
                :prefix-icon="Phone"
              />
            </el-form-item>
            
            <el-form-item label="孩子数量" prop="childrenCount">
              <el-input-number
                v-model="registerForm.childrenCount"
                :min="1"
                :max="5"
                controls-position="right"
                size="large"
                placeholder="请选择孩子数量"
              />
              <div class="hint-text">您可以后续添加更多孩子</div>
            </el-form-item>
            
            <el-form-item label="邀请码" prop="invitationCode">
              <el-input
                v-model="registerForm.invitationCode"
                placeholder="系统将自动生成家长邀请码"
                size="large"
                :prefix-icon="Key"
                :disabled="true"
              >
                <template #append>
                  <el-button @click="generateInvitationCode">
                    <el-icon><Refresh /></el-icon>
                    重新生成
                  </el-button>
                </template>
              </el-input>
              <div class="hint-text">将此邀请码提供给您的孩子进行账户绑定</div>
            </el-form-item>
          </div>
          
          <!-- 协议同意 -->
          <div class="agreement-section">
            <el-form-item prop="agreed">
              <el-checkbox v-model="registerForm.agreed">
                我已阅读并同意
                <el-link type="primary" @click="showUserAgreement">《用户服务协议》</el-link>
                和
                <el-link type="primary" @click="showPrivacyPolicy">《隐私政策》</el-link>
              </el-checkbox>
            </el-form-item>
          </div>
          
          <!-- 注册按钮 -->
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              @click="handleRegister"
              class="register-button"
            >
              <template #default>
                <span v-if="!loading">立即注册</span>
                <span v-else>注册中...</span>
              </template>
              <template #icon>
                <el-icon v-if="!loading"><UserPlus /></el-icon>
              </template>
            </el-button>
          </el-form-item>
          
          <!-- 登录链接 -->
          <div class="login-link">
            <span>已有账户？</span>
            <el-link type="primary" @click="goToLogin">立即登录</el-link>
          </div>
        </el-form>
        
        <!-- 注册步骤提示 -->
        <div class="registration-steps">
          <div class="steps-indicator">
            <div class="step" :class="{ active: currentStep >= 1 }">
              <div class="step-number">1</div>
              <div class="step-text">选择角色</div>
            </div>
            <div class="step-line"></div>
            <div class="step" :class="{ active: currentStep >= 2 }">
              <div class="step-number">2</div>
              <div class="step-text">填写信息</div>
            </div>
            <div class="step-line"></div>
            <div class="step" :class="{ active: currentStep >= 3 }">
              <div class="step-number">3</div>
              <div class="step-text">完成注册</div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 返回首页按钮 -->
    <el-button
      class="back-home-button"
      circle
      size="large"
      @click="goHome"
    >
      <el-icon><HomeFilled /></el-icon>
    </el-button>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import type { FormInstance, FormRules } from 'element-plus'
import {
  Promotion,
  User,
  UserFilled,
  Lock,
  Key,
  Message,
  Phone,
  UserPlus,
  HomeFilled,
  Refresh,
  Shield,
  Calendar,
  Trophy,
  Book,
  Heart
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

// 表单引用
const registerFormRef = ref<FormInstance>()

// 表单数据
const registerForm = reactive({
  role: 'child' as 'child' | 'parent',
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  childName: '',
  age: 8,
  grade: 'grade2',
  parentCode: '',
  parentName: '',
  phone: '',
  childrenCount: 1,
  invitationCode: '',
  agreed: false
})

const loading = ref(false)

// 计算当前步骤
const currentStep = computed(() => {
  if (registerForm.role && registerForm.username && registerForm.email && registerForm.password) {
    return 3
  } else if (registerForm.role) {
    return 2
  }
  return 1
})

// 密码强度计算
const passwordStrength = computed(() => {
  const password = registerForm.password
  if (!password) return 0
  
  let strength = 0
  if (password.length >= 8) strength += 1
  if (/[a-z]/.test(password)) strength += 1
  if (/[A-Z]/.test(password)) strength += 1
  if (/[0-9]/.test(password)) strength += 1
  if (/[^a-zA-Z0-9]/.test(password)) strength += 1
  
  return strength
})

const strengthClass = computed(() => {
  const strength = passwordStrength.value
  if (strength <= 2) return 'weak'
  if (strength <= 3) return 'medium'
  return 'strong'
})

const strengthText = computed(() => {
  const strength = passwordStrength.value
  if (strength <= 2) return '密码强度：弱'
  if (strength <= 3) return '密码强度：中等'
  return '密码强度：强'
})

// 表单验证规则
const registerRules: FormRules = {
  role: [
    { required: true, message: '请选择注册角色', trigger: 'change' }
  ],
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    {
      validator: (rule, value, callback) => {
        if (value !== registerForm.password) {
          callback(new Error('两次输入密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  childName: [
    { required: true, message: '请输入小朋友的真实姓名', trigger: 'blur' }
  ],
  age: [
    { required: true, message: '请选择年龄', trigger: 'blur' }
  ],
  grade: [
    { required: true, message: '请选择年级', trigger: 'change' }
  ],
  parentName: [
    { required: true, message: '请输入家长的真实姓名', trigger: 'blur' }
  ],
  phone: [
    { required: true, message: '请输入联系电话', trigger: 'blur' }
  ],
  agreed: [
    {
      validator: (rule, value, callback) => {
        if (!value) {
          callback(new Error('请同意用户协议和隐私政策'))
        } else {
          callback()
        }
      },
      trigger: 'change'
    }
  ]
}

// 功能介绍数据
const features = [
  {
    icon: Calendar,
    title: '日历学习计划',
    description: '每日任务清晰规划，学习进度可视化跟踪',
    color: '#4FC3F7'
  },
  {
    icon: Trophy,
    title: '奥特曼等级系统',
    description: '10个等级挑战，积分兑换成长奖励',
    color: '#FF9800'
  },
  {
    icon: Book,
    title: '英语单词本',
    description: '科学记忆曲线，发音默写智能复习',
    color: '#4CAF50'
  },
  {
    icon: Heart,
    title: '家长监护功能',
    description: '多孩子账户管理，学习数据实时监控',
    color: '#F44336'
  }
]

// 统计数据
const stats = [
  { number: '10+', label: '学习等级' },
  { number: '4', label: '大学科' },
  { number: '100+', label: '英语单词' },
  { number: '5000+', label: '注册用户' }
]

// 生成邀请码
const generateInvitationCode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let code = ''
  for (let i = 0; i < 8; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  registerForm.invitationCode = `INV-${code}`
}

// 初始化时生成邀请码
watch(() => registerForm.role, (newRole) => {
  if (newRole === 'parent') {
    generateInvitationCode()
  } else {
    registerForm.invitationCode = ''
  }
}, { immediate: true })

// 处理注册
const handleRegister = async () => {
  if (!registerFormRef.value) return
  
  // 验证表单
  const isValid = await registerFormRef.value.validate()
  if (!isValid) return
  
  loading.value = true
  
  try {
    // 调用store的注册方法
    await userStore.register(registerForm)
    
    // 注册成功后自动登录并跳转
    await userStore.login(registerForm.username, registerForm.password)
    
    if (userStore.isChild) {
      router.push('/child/home')
    } else if (userStore.isParent) {
      router.push('/parent/dashboard')
    }
  } catch (error) {
    console.error('注册失败:', error)
    // TODO: 显示错误提示
  } finally {
    loading.value = false
  }
}

// 导航方法
const goToLogin = () => {
  router.push('/login')
}

const goHome = () => {
  router.push('/')
}

const showUserAgreement = () => {
  // TODO: 显示用户协议对话框
  console.log('显示用户协议')
}

const showPrivacyPolicy = () => {
  // TODO: 显示隐私政策对话框
  console.log('显示隐私政策')
}
</script>

<style scoped lang="scss">
.register-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  
  .register-container {
    width: 100%;
    max-width: 1400px;
    background: white;
    border-radius: 24px;
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    display: flex;
    min-height: 700px;
  }
  
  .register-info {
    flex: 1;
    background: linear-gradient(135deg, rgba(30, 144, 255, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%);
    padding: 40px;
    
    .info-content {
      height: 100%;
      display: flex;
      flex-direction: column;
      
      .info-header {
        text-align: center;
        margin-bottom: 40px;
        
        .logo {
          display: inline-block;
          background: linear-gradient(135deg, #1e90ff 0%, #0d6efd 100%);
          border-radius: 50%;
          padding: 20px;
          margin-bottom: 20px;
          color: white;
          box-shadow: 0 4px 16px rgba(30, 144, 255, 0.3);
        }
        
        .app-name {
          font-size: 2.5rem;
          color: #333;
          margin: 0;
        }
      }
      
      .features-list {
        flex: 1;
        margin-bottom: 40px;
        
        .features-title {
          font-size: 1.5rem;
          color: #333;
          margin-bottom: 20px;
        }
        
        .feature-item {
          display: flex;
          gap: 16px;
          margin-bottom: 20px;
          padding: 12px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.7);
          transition: transform 0.2s;
          
          &:hover {
            transform: translateX(4px);
          }
          
          .feature-icon {
            flex-shrink: 0;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
          }
          
          .feature-content {
            .feature-title {
              margin: 0 0 4px;
              font-size: 1.1rem;
              color: #333;
            }
            
            .feature-description {
              margin: 0;
              font-size: 0.9rem;
              color: #666;
              line-height: 1.4;
            }
          }
        }
      }
      
      .stats-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
        margin-bottom: 30px;
        
        .stats-title {
          margin: 0 0 20px;
          font-size: 1.2rem;
          color: #333;
          text-align: center;
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          
          .stat {
            text-align: center;
            padding: 12px;
            background: #f8f9fa;
            border-radius: 12px;
            
            .stat-number {
              display: block;
              font-size: 1.8rem;
              font-weight: bold;
              color: #1e90ff;
              margin-bottom: 4px;
            }
            
            .stat-label {
              font-size: 0.9rem;
              color: #666;
            }
          }
        }
      }
      
      .security-notice {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 16px;
        background: rgba(76, 175, 80, 0.1);
        border-radius: 12px;
        
        .el-icon {
          color: #4CAF50;
          font-size: 24px;
          flex-shrink: 0;
        }
        
        p {
          margin: 0;
          font-size: 0.9rem;
          color: #333;
          line-height: 1.4;
        }
      }
    }
  }
  
  .register-form {
    flex: 1.5;
    padding: 40px;
    overflow-y: auto;
    
    .form-header {
      text-align: center;
      margin-bottom: 30px;
      
      .form-title {
        font-size: 2.2rem;
        color: #333;
        margin-bottom: 8px;
      }
      
      .form-subtitle {
        font-size: 1.1rem;
        color: #666;
        margin: 0;
      }
    }
    
    .role-selection {
      margin-bottom: 40px;
      
      .role-group {
        display: flex;
        gap: 16px;
        width: 100%;
        
        :deep(.el-radio-button) {
          flex: 1;
          
          .el-radio-button__inner {
            width: 100%;
            height: auto;
            padding: 24px;
            border-radius: 16px;
            border: 2px solid #e0e0e0;
            background: white;
            color: #666;
            transition: all 0.3s;
            
            &:hover {
              border-color: #1e90ff;
              background: rgba(30, 144, 255, 0.05);
            }
          }
          
          &.is-active {
            .el-radio-button__inner {
              border-color: #1e90ff;
              background: rgba(30, 144, 255, 0.1);
              color: #1e90ff;
              box-shadow: 0 4px 16px rgba(30, 144, 255, 0.15);
            }
          }
        }
        
        .role-content {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          
          .el-icon {
            margin-bottom: 8px;
          }
          
          .role-text {
            text-align: center;
            
            h4 {
              margin: 0 0 4px;
              font-size: 1.3rem;
            }
            
            p {
              margin: 0;
              font-size: 0.9rem;
              opacity: 0.8;
            }
          }
        }
      }
    }
    
    .register-form-content {
      .form-section {
        margin-bottom: 32px;
        padding-bottom: 24px;
        border-bottom: 1px solid #f0f0f0;
        
        .section-title {
          font-size: 1.4rem;
          color: #333;
          margin-bottom: 20px;
          padding-left: 8px;
          border-left: 4px solid #1e90ff;
        }
        
        .el-form-item {
          :deep(.el-form-item__label) {
            font-weight: 500;
            color: #555;
            padding-bottom: 8px;
          }
          
          .hint-text {
            font-size: 13px;
            color: #888;
            margin-top: 6px;
            line-height: 1.4;
          }
          
          .password-strength {
            margin-top: 8px;
            display: flex;
            align-items: center;
            gap: 12px;
            
            .strength-bar {
              flex: 1;
              height: 6px;
              border-radius: 3px;
              background: #e0e0e0;
              position: relative;
              overflow: hidden;
              
              &::after {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                height: 100%;
                width: 0;
                transition: width 0.3s, background-color 0.3s;
              }
              
              &.weak::after {
                width: 33%;
                background-color: #f44336;
              }
              
              &.medium::after {
                width: 66%;
                background-color: #ff9800;
              }
              
              &.strong::after {
                width: 100%;
                background-color: #4CAF50;
              }
            }
            
            .strength-text {
              font-size: 13px;
              font-weight: 500;
              min-width: 100px;
            }
          }
        }
      }
      
      .agreement-section {
        margin: 30px 0;
        padding: 20px;
        background: #f8f9fa;
        border-radius: 12px;
        
        :deep(.el-checkbox) {
          .el-checkbox__label {
            color: #666;
            font-size: 14px;
            
            .el-link {
              font-size: 14px;
            }
          }
        }
      }
      
      .register-button {
        width: 100%;
        font-size: 18px;
        height: 52px;
        font-weight: bold;
        margin-bottom: 20px;
      }
      
      .login-link {
        text-align: center;
        margin-top: 24px;
        
        span {
          color: #666;
          margin-right: 8px;
        }
        
        .el-link {
          font-weight: 500;
          font-size: 15px;
        }
      }
    }
    
    .registration-steps {
      margin-top: 40px;
      padding: 20px;
      background: rgba(30, 144, 255, 0.05);
      border-radius: 16px;
      
      .steps-indicator {
        display: flex;
        align-items: center;
        justify-content: space-between;
        max-width: 500px;
        margin: 0 auto;
        
        .step {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          opacity: 0.5;
          transition: opacity 0.3s;
          
          &.active {
            opacity: 1;
            
            .step-number {
              background: linear-gradient(135deg, #1e90ff 0%, #0d6efd 100%);
              color: white;
              box-shadow: 0 4px 12px rgba(30, 144, 255, 0.3);
            }
            
            .step-text {
              color: #1e90ff;
              font-weight: 500;
            }
          }
          
          .step-number {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: #e0e0e0;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 18px;
            transition: all 0.3s;
          }
          
          .step-text {
            font-size: 14px;
            color: #666;
            transition: color 0.3s;
          }
        }
        
        .step-line {
          flex: 1;
          height: 3px;
          background: #e0e0e0;
          margin: 0 20px;
        }
      }
    }
  }
  
  .back-home-button {
    position: absolute;
    top: 20px;
    left: 20px;
    background: white;
    color: #1e90ff;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    
    &:hover {
      transform: scale(1.1);
    }
  }
}

// 响应式设计
@media (max-width: 1200px) {
  .register-container {
    flex-direction: column;
    max-width: 800px;
  }
  
  .register-info {
    display: none;
  }
}

@media (max-width: 768px) {
  .register-page {
    padding: 10px;
    
    .register-form {
      padding: 30px 20px;
    }
  }
}
</style>