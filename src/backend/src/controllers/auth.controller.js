import userService from '../services/user.service.js';
import { validationResult } from 'express-validator';

/**
 * 认证控制器
 */
class AuthController {
  /**
   * 用户注册
   */
  async register(req, res) {
    try {
      // 验证请求数据
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          error: '请求数据验证失败',
          details: errors.array()
        });
      }
      
      const { username, email, password, role, parentCode, ...otherData } = req.body;
      
      // 创建用户
      const user = await userService.createUser({
        username,
        email,
        password,
        role,
        parentCode,
        ...otherData
      });
      
      // 如果是儿童账户，需要生成登录令牌
      if (role === 'child') {
        const authResult = await userService.login(username, password);
        return res.status(201).json({
          message: '注册成功',
          ...authResult
        });
      }
      
      // 家长账户直接返回成功信息
      res.status(201).json({
        message: '注册成功',
        user
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '注册失败'
      });
    }
  }
  
  /**
   * 用户登录
   */
  async login(req, res) {
    try {
      // 验证请求数据
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          error: '请求数据验证失败',
          details: errors.array()
        });
      }
      
      const { username, password } = req.body;
      
      // 登录验证
      const authResult = await userService.login(username, password);
      
      res.json({
        message: '登录成功',
        ...authResult
      });
    } catch (error) {
      res.status(401).json({
        error: error.message || '登录失败'
      });
    }
  }
  
  /**
   * 用户登出
   */
  async logout(req, res) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(400).json({
          error: '未提供认证令牌'
        });
      }
      
      await userService.logout(token);
      
      res.json({
        message: '登出成功'
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '登出失败'
      });
    }
  }
  
  /**
   * 验证令牌
   */
  async verify(req, res) {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({
          error: '未提供认证令牌'
        });
      }
      
      const decoded = await userService.verifyToken(token);
      
      res.json({
        message: '令牌有效',
        user: decoded.user
      });
    } catch (error) {
      res.status(401).json({
        error: error.message || '令牌无效'
      });
    }
  }
  
  /**
   * 生成家长邀请码
   */
  async generateInvitationCode(req, res) {
    try {
      const parentId = req.user.userId;
      
      const invitationCode = await userService.generateInvitationCode(parentId);
      
      res.json({
        message: '邀请码生成成功',
        invitationCode,
        instructions: '将此邀请码分享给您要添加的儿童，儿童注册时输入此邀请码即可关联到您的账户'
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '生成邀请码失败'
      });
    }
  }
  
  /**
   * 切换儿童账户
   */
  async switchChildAccount(req, res) {
    try {
      // 验证请求数据
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          error: '请求数据验证失败',
          details: errors.array()
        });
      }
      
      const parentId = req.user.userId;
      const { childId } = req.body;
      
      // 切换账户
      const authResult = await userService.switchChildAccount(parentId, childId);
      
      res.json({
        message: '儿童账户切换成功',
        ...authResult
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '切换儿童账户失败'
      });
    }
  }
  
  /**
   * 获取当前用户信息
   */
  async getCurrentUser(req, res) {
    try {
      const userId = req.user.userId;
      
      const userProfile = await userService.getUserProfile(userId);
      
      res.json({
        message: '获取用户信息成功',
        user: userProfile
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '获取用户信息失败'
      });
    }
  }
  
  /**
   * 更新用户信息
   */
  async updateProfile(req, res) {
    try {
      // 验证请求数据
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          error: '请求数据验证失败',
          details: errors.array()
        });
      }
      
      const userId = req.user.userId;
      const updateData = req.body;
      
      // 更新用户信息
      const updatedUser = await userService.updateUserProfile(userId, updateData);
      
      res.json({
        message: '用户信息更新成功',
        user: updatedUser
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '更新用户信息失败'
      });
    }
  }
}

export default new AuthController();