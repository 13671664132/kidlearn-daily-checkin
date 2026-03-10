import bcrypt from 'bcrypt';
import logger from './logger.js';

const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 10;

/**
 * 哈希密码
 * @param {string} password - 原始密码
 * @returns {Promise<string>} 哈希后的密码
 */
export async function hashPassword(password) {
  try {
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    logger.debug('密码哈希成功');
    return hash;
  } catch (error) {
    logger.error('密码哈希失败:', error);
    throw new Error('密码加密失败');
  }
}

/**
 * 验证密码
 * @param {string} password - 原始密码
 * @param {string} hash - 哈希后的密码
 * @returns {Promise<boolean>} 是否匹配
 */
export async function verifyPassword(password, hash) {
  try {
    const isValid = await bcrypt.compare(password, hash);
    logger.debug(`密码验证: ${isValid ? '成功' : '失败'}`);
    return isValid;
  } catch (error) {
    logger.error('密码验证失败:', error);
    throw new Error('密码验证失败');
  }
}

/**
 * 生成随机密码
 * @param {number} length - 密码长度
 * @returns {string} 随机密码
 */
export function generateRandomPassword(length = 12) {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
  let password = '';
  
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * chars.length);
    password += chars[randomIndex];
  }
  
  logger.debug(`随机密码生成成功 (长度: ${length})`);
  return password;
}

/**
 * 密码强度检查
 * @param {string} password - 待检查的密码
 * @returns {Object} 检查结果
 */
export function checkPasswordStrength(password) {
  const checks = {
    minLength: password.length >= 6,
    hasUppercase: /[A-Z]/.test(password),
    hasLowercase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)
  };
  
  const passedChecks = Object.values(checks).filter(Boolean).length;
  const totalChecks = Object.keys(checks).length;
  const strengthScore = Math.round((passedChecks / totalChecks) * 100);
  
  let strengthLevel;
  if (strengthScore >= 80) {
    strengthLevel = 'strong';
  } else if (strengthScore >= 60) {
    strengthLevel = 'medium';
  } else {
    strengthLevel = 'weak';
  }
  
  return {
    checks,
    strengthScore,
    strengthLevel,
    suggestions: !checks.minLength ? ['密码长度至少6位'] :
                !checks.hasUppercase ? ['包含至少一个大写字母'] :
                !checks.hasLowercase ? ['包含至少一个小写字母'] :
                !checks.hasNumber ? ['包含至少一个数字'] :
                !checks.hasSpecialChar ? ['包含至少一个特殊字符'] : []
  };
}