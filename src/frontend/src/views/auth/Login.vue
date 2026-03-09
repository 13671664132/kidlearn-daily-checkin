<template>
  <div class="login-page">
    <div class="login-container">
      <!-- 左侧装饰区域 -->
      <div class="login-decoration">
        <div class="decoration-content">
          <div class="floating-icons">
            <el-icon class="floating-icon math-icon"><DataAnalysis /></el-icon>
            <el-icon class="floating-icon chinese-icon"><EditPen /></el-icon>
            <el-icon class="floating-icon english-icon"><ChatLineSquare /></el-icon>
            <el-icon class="floating-icon science-icon"><Experiment /></el-icon>
          </div>
          
          <div class="decoration-text">
            <h2>开启学习冒险之旅</h2>
            <p>每天进步一点点，成为更棒的自己</p>
          </div>
          
          <div class="ultraman-showcase">
            <div class="ultraman-avatar">
              <el-icon size="80"><Star /></el-icon>
            </div>
            <p class="ultraman-text">奥特曼等级系统等你挑战！</p>
          </div>
        </div>
      </div>
      
      <!-- 右侧登录表单区域 -->
      <div class="login-form">
        <div class="form-header">
          <h1 class="form-title">欢迎回来</h1>
          <p class="form-subtitle">请登录您的账户继续学习</p>
        </div>
        
        <el-form
          ref="loginFormRef"
          :model="loginForm"
          :rules="loginRules"
          class="login-form-content"
          @submit.prevent="handleLogin"
        >
          <!-- 角色选择 -->
          <el-form-item label="登录身份" prop="role">
            <el-radio-group v-model="loginForm.role">
              <el-radio-button label="child">
                <el-icon><User /></el-icon>
                小朋友
              </el-radio-button>
              <el-radio-button label="parent">
                <el-icon><UserFilled /></el-icon>
                家长
              </el-radio-button>
            </el-radio-group>
          </el-form-item>
          
          <!-- 用户名 -->
          <el-form-item label="用户名" prop="username">
            <el-input
              v-model="loginForm.username"
              placeholder="请输入用户名"
              size="large"
              :prefix-icon="User"
            />
          </el-form-item>
          
          <!-- 密码 -->
          <el-form-item label="密码" prop="password">
            <el-input
              v-model="loginForm.password"
              type="password"
              placeholder="请输入密码"
              size="large"
              :prefix-icon="Lock"
              show-password
            />
          </el-form-item>
          
          <!-- 家长邀请码（儿童登录时显示） -->
          <el-form-item 
            v-if="loginForm.role === 'child'" 
            label="家长邀请码"
            prop="parentCode"
          >
            <el-input
              v-model="loginForm.parentCode"
              placeholder="请输入家长邀请码（可选）"
              size="large"
              :prefix-icon="Key"
            />
            <div class="hint-text">
              <el-icon><InfoFilled /></el-icon>
              如果这是您第一次登录，需要家长提供邀请码
            </div>
          </el-form-item>
          
          <!-- 记住我 -->
          <el-form-item>
            <el-checkbox v-model="loginForm.remember">记住我</el-checkbox>
            <el-link type="primary" class="forgot-link" @click="showForgotPassword">
              忘记密码？
            </el-link>
          </el-form-item>
          
          <!-- 登录按钮 -->
          <el-form-item>
            <el-button
              type="primary"
              size="large"
              :loading="loading"
              @click="handleLogin"
              class="login-button"
            >
              <template #default>
                <span v-if="!loading">登录</span>
                <span v-else>登录中...</span>
              </template>
              <template #icon>
                <el-icon v-if="!loading"><Login /></el-icon>
              </template>
            </el-button>
          </el-form-item>
          
          <!-- 注册链接 -->
          <div class="register-link">
            <span>还没有账户？</span>
            <el-link type="primary" @click="goToRegister">立即注册</el-link>
          </div>
          
          <!-- 快速演示登录 -->
          <div class="demo-login">
            <el-divider>
              <span class="divider-text">快速体验</span>
            </el-divider>
            
            <div class="demo-buttons">
              <el-button @click="useDemoChild" class="demo-button">
                <el-icon><User /></el-icon>
                儿童演示账户
              </el-button>
              <el-button @click="useDemoParent" class="demo-button">
                <el-icon><UserFilled /></el-icon>
                家长演示账户
              </el-button>
            </div>
          </div>
        </el-form>
        
        <!-- 底部说明 -->
        <div class="login-footer">
          <p class="safety-notice">
            <el-icon><Lock /></el-icon>
            您的账户信息安全加密，请放心使用
          </p>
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
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import type { FormInstance, FormRules } from 'element-plus'
import {
  User,
  UserFilled,
  Lock,
  Key,
  InfoFilled,
  Login,
  HomeFilled,
  DataAnalysis,
  EditPen,
  ChatLineSquare,
  Experiment,
  Star
} from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

// 表单引用
const loginFormRef = ref<FormInstance>()

// 表单数据
const loginForm = reactive({
  role: 'child' as 'child' | 'parent',
  username: '',
  password: '',
  parentCode: '',
  remember: false
})

const loading = ref(false)

// 表单验证规则
const loginRules: FormRules = {
  role: [
    { required: true, message: '请选择登录身份', trigger: 'change' }
  ],
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

// 处理登录
const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  // 验证表单
  const isValid = await loginFormRef.value.validate()
  if (!isValid) return
  
  loading.value = true
  
  try {
    // 调用store的登录方法
    await userStore.login(loginForm.username, loginForm.password)
    
    // 根据角色跳转
    if (userStore.isChild) {
      router.push('/child/home')
    } else if (userStore.isParent) {
      router.push('/parent/dashboard')
    }
  } catch (error) {
    console.error('登录失败:', error)
    // TODO: 显示错误提示
  } finally {
    loading.value = false
  }
}

// 使用儿童演示账户
const useDemoChild = () => {
  loginForm.role = 'child'
  loginForm.username = 'kid_demo'
  loginForm.password = 'demo123'
  handleLogin()
}

// 使用家长演示账户
const useDemoParent = () => {
  loginForm.role = 'parent'
  loginForm.username = 'parent_demo'
  loginForm.password = 'demo123'
  handleLogin()
}

// 导航方法
const goToRegister = () => {
  router.push('/register')
}

const goHome = () => {
  router.push('/')
}

const showForgotPassword = () => {
  // TODO: 显示忘记密码对话框
  console.log('显示忘记密码功能')
}
</script>

<style scoped lang="scss">
.login-page {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  position: relative;
  
  .login-container {
    width: 100%;
    max-width: 1200px;
    background: white;
    border-radius: 24px;
    box-shadow: 0 12px 48px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    display: flex;
    min-height: 600px;
  }
  
  .login-decoration {
    flex: 1;
    background: linear-gradient(135deg, rgba(30, 144, 255, 0.1) 0%, rgba(76, 175, 80, 0.05) 100%);
    padding: 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    
    .decoration-content {
      .floating-icons {
        position: relative;
        height: 200px;
        margin-bottom: 40px;
        
        .floating-icon {
          position: absolute;
          color: white;
          padding: 12px;
          border-radius: 50%;
          font-size: 24px;
          animation-duration: 3s;
          animation-iteration-count: infinite;
          animation-timing-function: ease-in-out;
          
          &.math-icon {
            top: 20%;
            left: 10%;
            background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%);
            animation-name: float-math;
          }
          
          &.chinese-icon {
            top: 10%;
            right: 20%;
            background: linear-gradient(135deg, #FF9800 0%, #FFB74D 100%);
            animation-name: float-chinese;
            animation-delay: 0.5s;
          }
          
          &.english-icon {
            bottom: 20%;
            left: 20%;
            background: linear-gradient(135deg, #2196F3 0%, #64B5F6 100%);
            animation-name: float-english;
            animation-delay: 1s;
          }
          
          &.science-icon {
            bottom: 10%;
            right: 10%;
            background: linear-gradient(135deg, #9C27B0 0%, #BA68C8 100%);
            animation-name: float-science;
            animation-delay: 1.5s;
          }
        }
      }
      
      .decoration-text {
        text-align: center;
        margin-bottom: 40px;
        
        h2 {
          font-size: 2rem;
          color: #333;
          margin-bottom: 12px;
        }
        
        p {
          font-size: 1.1rem;
          color: #666;
        }
      }
      
      .ultraman-showcase {
        text-align: center;
        padding: 24px;
        background: rgba(30, 144, 255, 0.08);
        border-radius: 16px;
        
        .ultraman-avatar {
          display: inline-block;
          background: linear-gradient(135deg, #ffd700 0%, #ff9800 100%);
          border-radius: 50%;
          padding: 20px;
          margin-bottom: 16px;
          color: white;
          animation: pulse 2s infinite;
        }
        
        .ultraman-text {
          font-size: 1.2rem;
          color: #1e90ff;
          font-weight: bold;
          margin: 0;
        }
      }
    }
  }
  
  .login-form {
    flex: 1;
    padding: 60px 40px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    
    .form-header {
      margin-bottom: 40px;
      text-align: center;
      
      .form-title {
        font-size: 2.5rem;
        color: #333;
        margin-bottom: 8px;
      }
      
      .form-subtitle {
        font-size: 1.1rem;
        color: #666;
        margin: 0;
      }
    }
    
    .login-form-content {
      .el-form-item {
        :deep(.el-form-item__label) {
          font-weight: 500;
          color: #555;
          padding-bottom: 6px;
        }
        
        .hint-text {
          font-size: 13px;
          color: #888;
          margin-top: 6px;
          display: flex;
          align-items: center;
          gap: 6px;
          
          .el-icon {
            font-size: 14px;
          }
        }
        
        .forgot-link {
          float: right;
          font-size: 14px;
        }
      }
      
      .login-button {
        width: 100%;
        font-size: 18px;
        height: 48px;
        font-weight: bold;
      }
      
      .register-link {
        text-align: center;
        margin-top: 20px;
        
        span {
          color: #666;
          margin-right: 8px;
        }
        
        .el-link {
          font-weight: 500;
        }
      }
      
      .demo-login {
        margin-top: 40px;
        
        .divider-text {
          color: #888;
          font-size: 14px;
          font-weight: 500;
        }
        
        .demo-buttons {
          display: flex;
          gap: 12px;
          margin-top: 20px;
          
          .demo-button {
            flex: 1;
            font-weight: 500;
            
            .el-icon {
              margin-right: 6px;
            }
          }
        }
      }
    }
    
    .login-footer {
      margin-top: 40px;
      text-align: center;
      
      .safety-notice {
        color: #666;
        font-size: 14px;
        margin: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        
        .el-icon {
          color: #4CAF50;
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

// 浮动动画
@keyframes float-math {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(10deg);
  }
}

@keyframes float-chinese {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-15px) rotate(-10deg);
  }
}

@keyframes float-english {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-25px) rotate(15deg);
  }
}

@keyframes float-science {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  50% {
    transform: translateY(-18px) rotate(-15deg);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 4px 12px rgba(255, 152, 0, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 8px 24px rgba(255, 152, 0, 0.4);
  }
}

@media (max-width: 992px) {
  .login-container {
    flex-direction: column;
  }
  
  .login-decoration {
    display: none;
  }
}

@media (max-width: 576px) {
  .login-page {
    padding: 10px;
    
    .login-form {
      padding: 40px 20px;
    }
  }
}
</style>