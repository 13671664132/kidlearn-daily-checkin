import userService from '../services/user.service.js';
import { prisma } from '../utils/db.js';
import logger from '../utils/logger.js';

/**
 * 认证中间件
 */
class AuthMiddleware {
  /**
   * 验证JWT令牌
   */
  async authenticate(req, res, next) {
    try {
      // 获取令牌
      const token = req.headers.authorization?.replace('Bearer ', '');
      
      if (!token) {
        return res.status(401).json({
          error: '访问此资源需要认证'
        });
      }
      
      // 验证令牌
      const decoded = await userService.verifyToken(token);
      
      // 将用户信息附加到请求对象
      req.user = decoded;
      
      logger.debug(`用户认证成功: ${decoded.username} (${decoded.role})`);
      next();
    } catch (error) {
      logger.error('认证失败:', error);
      res.status(401).json({
        error: error.message || '认证失败'
      });
    }
  }
  
  /**
   * 验证角色权限
   * @param {Array} allowedRoles - 允许的角色数组
   */
  authorize(allowedRoles) {
    return (req, res, next) => {
      try {
        const userRole = req.user?.role;
        
        if (!userRole) {
          return res.status(401).json({
            error: '用户信息缺失'
          });
        }
        
        if (!allowedRoles.includes(userRole)) {
          logger.warn(`权限不足: ${req.user.username} (${userRole}) 尝试访问 ${req.method} ${req.originalUrl}`);
          return res.status(403).json({
            error: '没有权限访问此资源'
          });
        }
        
        logger.debug(`角色授权通过: ${req.user.username} (${userRole})`);
        next();
      } catch (error) {
        logger.error('授权检查失败:', error);
        res.status(500).json({
          error: '授权检查失败'
        });
      }
    };
  }
  
  /**
   * 验证是否为家长用户
   */
  requireParent(req, res, next) {
    return this.authorize(['parent'])(req, res, next);
  }
  
  /**
   * 验证是否为儿童用户
   */
  requireChild(req, res, next) {
    return this.authorize(['child'])(req, res, next);
  }
  
  /**
   * 验证是否为家长或儿童（所有登录用户）
   */
  requireUser(req, res, next) {
    return this.authorize(['parent', 'child'])(req, res, next);
  }
  
  /**
   * 验证儿童是否属于当前家长
   */
  async validateChildOwnership(req, res, next) {
    try {
      const parentId = req.user.userId;
      const childId = req.params.childId || req.body.childId;
      
      if (!childId) {
        return next();
      }
      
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
          error: '该儿童账户不属于当前家长'
        });
      }
      
      logger.debug(`儿童账户所有权验证通过: 家长 ${parentId}, 儿童 ${childId}`);
      next();
    } catch (error) {
      logger.error('儿童账户所有权验证失败:', error);
      res.status(500).json({
        error: '验证儿童账户所有权失败'
      });
    }
  }
}

export default new AuthMiddleware();