import express from 'express';
import userController from '../controllers/user.controller.js';
import authMiddleware from '../middlewares/auth.middleware.js';
import userValidator from '../validators/user.validator.js';

const router = express.Router();

// 所有用户路由都需要认证
router.use(authMiddleware.authenticate);
router.use(authMiddleware.requireUser);

/**
 * @route GET /api/v1/users/me
 * @desc 获取当前用户信息
 * @access Private
 */
router.get('/me', userController.getCurrentUser);

/**
 * @route PUT /api/v1/users/me
 * @desc 更新当前用户信息
 * @access Private
 */
router.put('/me', userValidator.updateProfile, userController.updateProfile);

/**
 * @route GET /api/v1/users/children
 * @desc 获取用户的儿童账户列表（仅家长）
 * @access Private (仅家长)
 */
router.get(
  '/children',
  authMiddleware.requireParent,
  userController.getChildrenList
);

/**
 * @route GET /api/v1/users/children/:childId
 * @desc 获取指定儿童账户信息
 * @access Private (家长或儿童本人)
 */
router.get(
  '/children/:childId',
  userController.getChildProfile
);

/**
 * @route POST /api/v1/users/children/:childId/deduct-points
 * @desc 家长手动扣除儿童积分
 * @access Private (仅家长)
 */
router.post(
  '/children/:childId/deduct-points',
  authMiddleware.requireParent,
  authMiddleware.validateChildOwnership,
  userValidator.deductPoints,
  userController.deductChildPoints
);

/**
 * @route POST /api/v1/users/children/:childId/add-points
 * @desc 家长为儿童添加积分（奖励）
 * @access Private (仅家长)
 */
router.post(
  '/children/:childId/add-points',
  authMiddleware.requireParent,
  authMiddleware.validateChildOwnership,
  userValidator.addPoints,
  userController.addChildPoints
);

export default router;