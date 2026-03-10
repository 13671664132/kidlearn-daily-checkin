import express from 'express';
import authController from '../controllers/auth.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import authValidator from '../validators/auth.validator.js';

const router = express.Router();

/**
 * @route POST /api/v1/auth/register
 * @desc 用户注册
 * @access Public
 */
router.post(
  '/register',
  authValidator.register,
  authController.register
);

/**
 * @route POST /api/v1/auth/login
 * @desc 用户登录
 * @access Public
 */
router.post(
  '/login',
  authValidator.login,
  authController.login
);

/**
 * @route POST /api/v1/auth/logout
 * @desc 用户登出
 * @access Private
 */
router.post(
  '/logout',
  authMiddleware.authenticate,
  authController.logout
);

/**
 * @route GET /api/v1/auth/verify
 * @desc 验证令牌有效性
 * @access Private
 */
router.get(
  '/verify',
  authMiddleware.authenticate,
  authController.verify
);

/**
 * @route GET /api/v1/auth/me
 * @desc 获取当前用户信息
 * @access Private
 */
router.get(
  '/me',
  authMiddleware.authenticate,
  authMiddleware.requireUser,
  authController.getCurrentUser
);

/**
 * @route PUT /api/v1/auth/me
 * @desc 更新当前用户信息
 * @access Private
 */
router.put(
  '/me',
  authMiddleware.authenticate,
  authMiddleware.requireUser,
  authValidator.updateProfile,
  authController.updateProfile
);

/**
 * @route POST /api/v1/auth/invitation-code
 * @desc 生成家长邀请码
 * @access Private (仅家长)
 */
router.post(
  '/invitation-code',
  authMiddleware.authenticate,
  authMiddleware.requireParent,
  authController.generateInvitationCode
);

/**
 * @route POST /api/v1/auth/switch-child
 * @desc 切换儿童账户（家长切换到自己管理的儿童账户）
 * @access Private (仅家长)
 */
router.post(
  '/switch-child',
  authMiddleware.authenticate,
  authMiddleware.requireParent,
  authValidator.switchChildAccount,
  authController.switchChildAccount
);

export default router;