import { body, param } from 'express-validator';

/**
 * 用户相关验证规则
 */
const userValidator = {
  // 更新用户信息验证
  updateProfile: [
    body('displayName')
      .optional()
      .isLength({ min: 1, max: 50 }).withMessage('显示名称长度必须在1-50个字符之间'),
    
    body('email')
      .optional()
      .isEmail().withMessage('请输入有效的邮箱地址')
      .normalizeEmail(),
    
    body('age')
      .optional()
      .isInt({ min: 3, max: 18 }).withMessage('年龄必须在3-18岁之间'),
    
    body('grade')
      .optional()
      .isString().withMessage('年级必须是字符串'),
    
    body('profilePictureUrl')
      .optional()
      .isURL().withMessage('头像URL必须是有效的URL'),
    
    body('password')
      .optional()
      .isLength({ min: 6 }).withMessage('密码长度至少6位')
      .matches(/[a-zA-Z]/).withMessage('密码必须包含字母')
      .matches(/[0-9]/).withMessage('密码必须包含数字'),
    
    body('dailyLearningGoal')
      .optional()
      .isInt({ min: 15, max: 180 }).withMessage('每日学习目标必须在15-180分钟之间')
  ],
  
  // 扣除积分验证
  deductPoints: [
    body('childId')
      .notEmpty().withMessage('儿童ID不能为空')
      .isUUID().withMessage('儿童ID必须是有效的UUID'),
    
    body('points')
      .notEmpty().withMessage('扣除积分不能为空')
      .isInt({ min: 1, max: 1000 }).withMessage('扣除积分必须在1-1000之间'),
    
    body('reason')
      .optional()
      .isLength({ min: 1, max: 200 }).withMessage('理由长度必须在1-200个字符之间')
  ],
  
  // 添加积分验证
  addPoints: [
    body('childId')
      .notEmpty().withMessage('儿童ID不能为空')
      .isUUID().withMessage('儿童ID必须是有效的UUID'),
    
    body('points')
      .notEmpty().withMessage('奖励积分不能为空')
      .isInt({ min: 1, max: 1000 }).withMessage('奖励积分必须在1-1000之间'),
    
    body('reason')
      .optional()
      .isLength({ min: 1, max: 200 }).withMessage('理由长度必须在1-200个字符之间')
  ],
  
  // 获取儿童信息参数验证
  getChildProfile: [
    param('childId')
      .notEmpty().withMessage('儿童ID不能为空')
      .isUUID().withMessage('儿童ID必须是有效的UUID')
  ]
};

export default userValidator;