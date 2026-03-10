import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';
import logger from '../utils/logger.js';

const prisma = new PrismaClient();
const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

/**
 * 用户服务类
 */
class UserService {
  /**
   * 创建新用户
   * @param {Object} userData - 用户数据
   * @returns {Promise<Object>} - 创建的用户（不含密码）
   */
  async createUser(userData) {
    try {
      const { username, email, password, role, parentCode, ...otherData } = userData;
      
      // 检查用户名是否已存在
      const existingUser = await prisma.user.findUnique({
        where: { username }
      });
      
      if (existingUser) {
        throw new Error('用户名已存在');
      }
      
      // 检查邮箱是否已存在
      if (email) {
        const existingEmail = await prisma.user.findUnique({
          where: { email }
        });
        
        if (existingEmail) {
          throw new Error('邮箱已被注册');
        }
      }
      
      // 哈希密码
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      
      // 处理家长邀请码
      let parentId = null;
      if (role === 'child' && parentCode) {
        // 查找邀请码对应的家长用户
        // 这里简化处理，实际应该有一个邀请码表
        // 暂时使用邀请码作为家长的用户名进行查找
        const parent = await prisma.user.findUnique({
          where: { username: parentCode }
        });
        
        if (!parent || parent.role !== 'parent') {
          throw new Error('无效的家长邀请码');
        }
        
        parentId = parent.id;
      }
      
      // 创建用户
      const user = await prisma.user.create({
        data: {
          username,
          email,
          passwordHash,
          role,
          parentId,
          ...otherData
        }
      });
      
      // 移除密码哈希
      const { passwordHash: _, ...userWithoutPassword } = user;
      
      logger.info(`用户创建成功: ${username} (${role})`);
      return userWithoutPassword;
    } catch (error) {
      logger.error('创建用户失败:', error);
      throw error;
    }
  }
  
  /**
   * 用户登录
   * @param {string} username - 用户名
   * @param {string} password - 密码
   * @returns {Promise<Object>} - 认证令牌和用户信息
   */
  async login(username, password) {
    try {
      // 查找用户
      const user = await prisma.user.findUnique({
        where: { username },
        include: {
          currentLevel: true,
          parent: {
            select: {
              id: true,
              username: true,
              displayName: true
            }
          }
        }
      });
      
      if (!user) {
        throw new Error('用户名或密码错误');
      }
      
      // 验证密码
      const isValidPassword = await bcrypt.compare(password, user.passwordHash);
      
      if (!isValidPassword) {
        throw new Error('用户名或密码错误');
      }
      
      // 生成JWT令牌
      const token = jwt.sign(
        { 
          userId: user.id, 
          username: user.username,
          role: user.role 
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );
      
      // 创建用户会话记录
      await prisma.userSession.create({
        data: {
          userId: user.id,
          token,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7天后过期
        }
      });
      
      // 移除密码哈希
      const { passwordHash, ...userWithoutPassword } = user;
      
      logger.info(`用户登录成功: ${username}`);
      
      return {
        token,
        user: userWithoutPassword
      };
    } catch (error) {
      logger.error('用户登录失败:', error);
      throw error;
    }
  }
  
  /**
   * 验证JWT令牌
   * @param {string} token - JWT令牌
   * @returns {Promise<Object>} - 解码后的令牌数据
   */
  async verifyToken(token) {
    try {
      // 检查令牌是否在黑名单中（已注销）
      const session = await prisma.userSession.findFirst({
        where: { token }
      });
      
      if (!session || new Date() > session.expiresAt) {
        throw new Error('令牌无效或已过期');
      }
      
      // 验证JWT
      const decoded = jwt.verify(token, JWT_SECRET);
      
      // 获取用户信息
      const user = await prisma.user.findUnique({
        where: { id: decoded.userId },
        select: {
          id: true,
          username: true,
          role: true,
          parentId: true,
          displayName: true,
          currentPoints: true,
          currentLevel: true
        }
      });
      
      if (!user) {
        throw new Error('用户不存在');
      }
      
      return {
        ...decoded,
        user
      };
    } catch (error) {
      logger.error('令牌验证失败:', error);
      throw error;
    }
  }
  
  /**
   * 用户登出
   * @param {string} token - JWT令牌
   * @returns {Promise<boolean>} - 是否成功登出
   */
  async logout(token) {
    try {
      // 从会话表中删除记录
      await prisma.userSession.deleteMany({
        where: { token }
      });
      
      logger.info('用户登出成功');
      return true;
    } catch (error) {
      logger.error('用户登出失败:', error);
      throw error;
    }
  }
  
  /**
   * 获取用户信息
   * @param {string} userId - 用户ID
   * @returns {Promise<Object>} - 用户信息
   */
  async getUserProfile(userId) {
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          parentId: true,
          profilePictureUrl: true,
          displayName: true,
          age: true,
          grade: true,
          totalPoints: true,
          currentPoints: true,
          currentLevel: true,
          levelUpAt: true,
          dailyLearningGoal: true,
          streakDays: true,
          lastCheckinDate: true,
          createdAt: true,
          updatedAt: true,
          parent: {
            select: {
              id: true,
              username: true,
              displayName: true
            }
          },
          children: {
            select: {
              id: true,
              username: true,
              displayName: true,
              age: true,
              grade: true,
              currentPoints: true,
              currentLevel: true
            }
          }
        }
      });
      
      if (!user) {
        throw new Error('用户不存在');
      }
      
      return user;
    } catch (error) {
      logger.error('获取用户信息失败:', error);
      throw error;
    }
  }
  
  /**
   * 更新用户信息
   * @param {string} userId - 用户ID
   * @param {Object} updateData - 更新数据
   * @returns {Promise<Object>} - 更新后的用户信息
   */
  async updateUserProfile(userId, updateData) {
    try {
      // 如果包含密码，需要哈希
      if (updateData.password) {
        updateData.passwordHash = await bcrypt.hash(updateData.password, SALT_ROUNDS);
        delete updateData.password;
      }
      
      const user = await prisma.user.update({
        where: { id: userId },
        data: updateData,
        select: {
          id: true,
          username: true,
          email: true,
          role: true,
          parentId: true,
          profilePictureUrl: true,
          displayName: true,
          age: true,
          grade: true,
          totalPoints: true,
          currentPoints: true,
          currentLevel: true,
          levelUpAt: true,
          dailyLearningGoal: true,
          streakDays: true,
          lastCheckinDate: true,
          createdAt: true,
          updatedAt: true
        }
      });
      
      logger.info(`用户信息更新成功: ${userId}`);
      return user;
    } catch (error) {
      logger.error('更新用户信息失败:', error);
      throw error;
    }
  }
  
  /**
   * 生成家长邀请码
   * @param {string} parentId - 家长用户ID
   * @returns {Promise<string>} - 邀请码
   */
  async generateInvitationCode(parentId) {
    try {
      // 获取家长用户信息
      const parent = await prisma.user.findUnique({
        where: { id: parentId },
        select: { username: true }
      });
      
      if (!parent || parent.role !== 'parent') {
        throw new Error('无效的家长用户');
      }
      
      // 使用家长用户名作为邀请码（简化实现）
      // 实际项目中应该生成唯一的邀请码并存储
      const invitationCode = parent.username;
      
      logger.info(`邀请码生成成功: ${invitationCode} (家长: ${parentId})`);
      return invitationCode;
    } catch (error) {
      logger.error('生成邀请码失败:', error);
      throw error;
    }
  }
  
  /**
   * 切换当前登录的儿童账户
   * @param {string} parentId - 家长用户ID
   * @param {string} childId - 要切换的儿童用户ID
   * @returns {Promise<Object>} - 切换后的用户信息和令牌
   */
  async switchChildAccount(parentId, childId) {
    try {
      // 验证孩子是否属于该家长
      const child = await prisma.user.findFirst({
        where: {
          id: childId,
          parentId,
          role: 'child'
        },
        include: {
          currentLevel: true
        }
      });
      
      if (!child) {
        throw new Error('该儿童账户不属于当前家长或不存在');
      }
      
      // 为儿童账户生成新的JWT令牌
      const token = jwt.sign(
        { 
          userId: child.id, 
          username: child.username,
          role: child.role 
        },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
      );
      
      // 创建会话记录
      await prisma.userSession.create({
        data: {
          userId: child.id,
          token,
          expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7天后过期
        }
      });
      
      // 移除密码哈希
      const { passwordHash, ...childWithoutPassword } = child;
      
      logger.info(`儿童账户切换成功: ${child.username} (家长: ${parentId})`);
      
      return {
        token,
        user: childWithoutPassword
      };
    } catch (error) {
      logger.error('切换儿童账户失败:', error);
      throw error;
    }
  }
}

export default new UserService();