import userService from '../services/user.service.js';
import { prisma } from '../utils/db.js';
import { validationResult } from 'express-validator';

/**
 * 用户控制器
 */
class UserController {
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
  
  /**
   * 获取用户的儿童账户列表（仅家长）
   */
  async getChildrenList(req, res) {
    try {
      const parentId = req.user.userId;
      
      // 验证用户是家长
      const user = await prisma.user.findUnique({
        where: { id: parentId },
        select: { role: true }
      });
      
      if (!user || user.role !== 'parent') {
        return res.status(403).json({
          error: '只有家长可以查看儿童账户列表'
        });
      }
      
      // 获取儿童列表
      const children = await prisma.user.findMany({
        where: {
          parentId,
          role: 'child'
        },
        select: {
          id: true,
          username: true,
          displayName: true,
          age: true,
          grade: true,
          currentPoints: true,
          currentLevel: true,
          dailyLearningGoal: true,
          streakDays: true,
          lastCheckinDate: true,
          createdAt: true
        },
        orderBy: {
          createdAt: 'desc'
        }
      });
      
      res.json({
        message: '获取儿童列表成功',
        children,
        count: children.length
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '获取儿童列表失败'
      });
    }
  }
  
  /**
   * 获取指定儿童账户信息（家长或儿童本人）
   */
  async getChildProfile(req, res) {
    try {
      const childId = req.params.childId;
      const currentUserId = req.user.userId;
      const currentUserRole = req.user.role;
      
      // 验证权限：要么是儿童本人，要么是家长查看自己的孩子
      const child = await prisma.user.findUnique({
        where: { id: childId },
        select: {
          id: true,
          username: true,
          displayName: true,
          age: true,
          grade: true,
          currentPoints: true,
          currentLevel: true,
          dailyLearningGoal: true,
          streakDays: true,
          lastCheckinDate: true,
          createdAt: true,
          parentId: true
        }
      });
      
      if (!child) {
        return res.status(404).json({
          error: '儿童账户不存在'
        });
      }
      
      // 权限检查
      const isSelf = childId === currentUserId;
      const isParent = currentUserRole === 'parent' && child.parentId === currentUserId;
      
      if (!isSelf && !isParent) {
        return res.status(403).json({
          error: '没有权限查看此儿童账户信息'
        });
      }
      
      res.json({
        message: '获取儿童信息成功',
        child
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '获取儿童信息失败'
      });
    }
  }
  
  /**
   * 家长手动扣除儿童积分
   */
  async deductChildPoints(req, res) {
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
      const { childId, points, reason } = req.body;
      
      // 验证孩子是否属于该家长
      const child = await prisma.user.findFirst({
        where: {
          id: childId,
          parentId,
          role: 'child'
        }
      });
      
      if (!child) {
        return res.status(403).json({
          error: '该儿童账户不属于当前家长或不存在'
        });
      }
      
      // 验证积分足够扣除
      if (child.currentPoints < points) {
        return res.status(400).json({
          error: '儿童积分不足，无法扣除'
        });
      }
      
      // 扣除积分并记录交易
      const updatedChild = await prisma.user.update({
        where: { id: childId },
        data: {
          currentPoints: {
            decrement: points
          }
        }
      });
      
      // 创建积分交易记录
      await prisma.pointTransaction.create({
        data: {
          childId,
          transactionType: 'manual_deduction',
          points: -points,
          balanceAfter: updatedChild.currentPoints,
          description: `家长手动扣除积分: ${reason || '无理由'}`,
          parentOperatorId: parentId,
          reason
        }
      });
      
      res.json({
        message: '积分扣除成功',
        child: {
          id: updatedChild.id,
          username: updatedChild.username,
          displayName: updatedChild.displayName,
          currentPoints: updatedChild.currentPoints
        },
        pointsDeducted: points,
        reason
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '积分扣除失败'
      });
    }
  }
  
  /**
   * 家长为儿童添加积分（奖励）
   */
  async addChildPoints(req, res) {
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
      const { childId, points, reason } = req.body;
      
      // 验证孩子是否属于该家长
      const child = await prisma.user.findFirst({
        where: {
          id: childId,
          parentId,
          role: 'child'
        }
      });
      
      if (!child) {
        return res.status(403).json({
          error: '该儿童账户不属于当前家长或不存在'
        });
      }
      
      // 添加积分并记录交易
      const updatedChild = await prisma.user.update({
        where: { id: childId },
        data: {
          currentPoints: {
            increment: points
          },
          totalPoints: {
            increment: points
          }
        }
      });
      
      // 创建积分交易记录
      await prisma.pointTransaction.create({
        data: {
          childId,
          transactionType: 'system_adjustment',
          points,
          balanceAfter: updatedChild.currentPoints,
          description: `家长奖励积分: ${reason || '无理由'}`,
          parentOperatorId: parentId,
          reason
        }
      });
      
      res.json({
        message: '积分添加成功',
        child: {
          id: updatedChild.id,
          username: updatedChild.username,
          displayName: updatedChild.displayName,
          currentPoints: updatedChild.currentPoints
        },
        pointsAdded: points,
        reason
      });
    } catch (error) {
      res.status(400).json({
        error: error.message || '积分添加失败'
      });
    }
  }
}

export default new UserController();