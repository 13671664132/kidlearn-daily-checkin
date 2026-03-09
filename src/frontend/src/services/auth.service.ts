/**
 * 前端模拟认证服务
 * 使用localStorage存储用户数据，模拟用户认证功能
 */

export interface User {
  id: string;
  username: string;
  email?: string;
  password: string; // 模拟存储，实际应用应加密
  role: 'parent' | 'child';
  displayName: string;
  avatar?: string;
  parentId?: string; // 仅孩子有此字段，指向家长ID
  age?: number; // 孩子年龄
  grade?: string; // 孩子年级
  currentPoints: number;
  currentLevel: number;
  streakDays: number;
  lastCheckinDate?: string; // YYYY-MM-DD
  dailyLearningGoal: number; // 分钟
  createdAt: string;
  updatedAt: string;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface RegisterData {
  username: string;
  email?: string;
  password: string;
  displayName: string;
  role: 'parent' | 'child';
  parentId?: string; // 孩子注册时需要
  age?: number;
  grade?: string;
}

// localStorage键名
export const STORAGE_KEYS = {
  USERS: 'kidlearn_users',
  CURRENT_USER: 'kidlearn_current_user',
  SESSION_TOKEN: 'kidlearn_session_token'
};

/**
 * 初始化模拟用户数据（如果不存在）
 */
const initializeMockUsers = (): void => {
  if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
    const mockUsers: User[] = [
      {
        id: 'parent-001',
        username: 'parent1',
        email: 'parent1@example.com',
        password: 'password123',
        role: 'parent',
        displayName: '张爸爸',
        currentPoints: 0,
        currentLevel: 0,
        streakDays: 0,
        dailyLearningGoal: 60,
        createdAt: '2026-03-01T10:00:00Z',
        updatedAt: '2026-03-01T10:00:00Z'
      },
      {
        id: 'child-001',
        username: 'child1',
        password: 'password123',
        role: 'child',
        displayName: '小明',
        parentId: 'parent-001',
        age: 8,
        grade: '上海二年级',
        currentPoints: 150,
        currentLevel: 3,
        streakDays: 7,
        dailyLearningGoal: 30,
        createdAt: '2026-03-01T10:00:00Z',
        updatedAt: '2026-03-03T08:00:00Z'
      },
      {
        id: 'child-002',
        username: 'child2',
        password: 'password123',
        role: 'child',
        displayName: '小红',
        parentId: 'parent-001',
        age: 7,
        grade: '上海二年级',
        currentPoints: 80,
        currentLevel: 2,
        streakDays: 3,
        dailyLearningGoal: 30,
        createdAt: '2026-03-02T10:00:00Z',
        updatedAt: '2026-03-03T09:00:00Z'
      }
    ];
    
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(mockUsers));
  }
};

/**
 * 获取所有用户
 */
const getAllUsers = (): User[] => {
  const usersJson = localStorage.getItem(STORAGE_KEYS.USERS);
  return usersJson ? JSON.parse(usersJson) : [];
};

/**
 * 保存所有用户
 */
const saveAllUsers = (users: User[]): void => {
  localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
};

/**
 * 根据用户名查找用户
 */
const findUserByUsername = (username: string): User | undefined => {
  const users = getAllUsers();
  return users.find(user => user.username === username);
};

/**
 * 根据ID查找用户
 */
const findUserById = (id: string): User | undefined => {
  const users = getAllUsers();
  return users.find(user => user.id === id);
};

/**
 * 获取当前登录用户
 */
export const getCurrentUser = (): User | null => {
  const userJson = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
  return userJson ? JSON.parse(userJson) : null;
};

/**
 * 设置当前登录用户
 */
const setCurrentUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
  // 同时生成一个模拟的session token
  localStorage.setItem(STORAGE_KEYS.SESSION_TOKEN, `mock-jwt-${user.id}-${Date.now()}`);
};

/**
 * 清除当前登录用户
 */
export const clearCurrentUser = (): void => {
  localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
  localStorage.removeItem(STORAGE_KEYS.SESSION_TOKEN);
};

/**
 * 获取当前会话token
 */
export const getSessionToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.SESSION_TOKEN);
};

/**
 * 用户登录
 */
export const login = async (credentials: LoginCredentials): Promise<User> => {
  initializeMockUsers();
  
  const user = findUserByUsername(credentials.username);
  
  if (!user) {
    throw new Error('用户名不存在');
  }
  
  if (user.password !== credentials.password) {
    throw new Error('密码错误');
  }
  
  setCurrentUser(user);
  return user;
};

/**
 * 用户注册
 */
export const register = async (data: RegisterData): Promise<User> => {
  initializeMockUsers();
  
  // 检查用户名是否已存在
  const existingUser = findUserByUsername(data.username);
  if (existingUser) {
    throw new Error('用户名已存在');
  }
  
  // 生成新用户ID
  const newId = `${data.role}-${Date.now()}`;
  
  // 如果是孩子角色，验证parentId是否存在
  if (data.role === 'child' && data.parentId) {
    const parent = findUserById(data.parentId);
    if (!parent || parent.role !== 'parent') {
      throw new Error('关联的家长账号不存在');
    }
  }
  
  const newUser: User = {
    id: newId,
    username: data.username,
    email: data.email,
    password: data.password,
    role: data.role,
    displayName: data.displayName,
    parentId: data.parentId,
    age: data.age,
    grade: data.grade,
    currentPoints: 0,
    currentLevel: 1,
    streakDays: 0,
    dailyLearningGoal: data.role === 'child' ? 30 : 60,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };
  
  const users = getAllUsers();
  users.push(newUser);
  saveAllUsers(users);
  
  // 自动登录
  setCurrentUser(newUser);
  
  return newUser;
};

/**
 * 用户登出
 */
export const logout = async (): Promise<void> => {
  clearCurrentUser();
};

/**
 * 获取家长的所有孩子
 */
export const getChildrenByParentId = (parentId: string): User[] => {
  const users = getAllUsers();
  return users.filter(user => user.role === 'child' && user.parentId === parentId);
};

/**
 * 家长添加孩子账户
 */
export const addChildAccount = async (parentId: string, childData: Omit<RegisterData, 'role' | 'parentId'>): Promise<User> => {
  const parent = findUserById(parentId);
  if (!parent || parent.role !== 'parent') {
    throw new Error('家长账号不存在');
  }
  
  const registerData: RegisterData = {
    ...childData,
    role: 'child',
    parentId
  };
  
  return register(registerData);
};

/**
 * 更新用户信息
 */
export const updateUser = async (userId: string, updates: Partial<Omit<User, 'id' | 'username' | 'role' | 'parentId'>>): Promise<User> => {
  const users = getAllUsers();
  const userIndex = users.findIndex(user => user.id === userId);
  
  if (userIndex === -1) {
    throw new Error('用户不存在');
  }
  
  const updatedUser = {
    ...users[userIndex],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  
  users[userIndex] = updatedUser;
  saveAllUsers(users);
  
  // 如果当前登录的是这个用户，更新当前用户信息
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    setCurrentUser(updatedUser);
  }
  
  return updatedUser;
};

/**
 * 检查用户是否已登录
 */
export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

/**
 * 获取当前用户角色
 */
export const getCurrentUserRole = (): 'parent' | 'child' | null => {
  const user = getCurrentUser();
  return user ? user.role : null;
};

// 初始化
initializeMockUsers();