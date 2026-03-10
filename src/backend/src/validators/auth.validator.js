import { body, param } from 'express-validator';

/**
 * 认证相关验证规则
 */
const authValidator = {
  // 注册验证
  register: [
    body('username')
      .notEmpty().withMessage('用户名不能为空')
      .isLength({ min: 3, max: 50 }).withMessage('用户名长度必须在3-50个字符之间')
      .matches(/^[a-zA-Z0-9_]+$/).withMessage('用户名只能包含字母、数字和下划线'),
    
    body('email')
      .optional()
      .isEmail().withMessage('请输入有效的邮箱地址')
      .normalizeEmail(),
    
    body('password')
      .notEmpty().withMessage('密码不能为空')
      .isLength({ min: 6 }).withMessage('密码长度至少6位')
      .matches(/[a-zA-Z]/).withMessage('密码必须包含字母')
      .matches(/[0-9]/).withMessage('密码必须包含数字'),
    
    body('role')
      .notEmpty().withMessage('角色不能为空')
      .isIn(['parent', 'child']).withMessage('角色必须是家长或儿童'),
    
    body('parentCode')
      .if(body('role').equals('child'))
      .notEmpty().withMessage('儿童注册必须提供家长邀请码'),
    
    body('displayName')
      .optional()
      .isLength({ min: 1, max: 50 }).withMessage('显示名称长度必须在1-50个字符之间'),
    
    body('age')
      .if(body('role').equals('child'))
      .notEmpty().withMessage('儿童年龄不能为空')
      .isInt({ min: 3, max: 18 }).withMessage('年龄必须在3-18岁之间'),
    
    body('grade')
      .if(body('role').equals('child'))
      .notEmpty().withMessage('儿童年级不能为空')
      .isString().withMessage('年级必须是字符串')
  ],
  
  // 登录验证
  login: [
    body('username')
      .notEmpty().withMessage('用户名不能为空'),
    
    body('password')
      .notEmpty().withMessage('密码不能为空')
  ],
  
  // 生成邀请码验证
  generateInvitationCode: [
    // 无需特殊验证，只需验证用户是家长
  ],
  
  // 切换儿童账户验证
  switchChildAccount: [
    body('childId')
      .notEmpty().withMessage('儿童ID不能为空')
      .isUUID().withMessage('儿童ID必须是有效的UUID')
  ],
  
  // 更新用户信息验证
  updateProfile: [
    body('displayName')
      .optional()
      .isLength({ min: 1, max: 50 }).withMessage('显示名称长度必须在1-50个字符之间'),
    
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
  ]
};

export default authValidator;