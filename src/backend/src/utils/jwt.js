import jwt from 'jsonwebtoken';
import logger from './logger.js';

const JWT_SECRET = process.env.JWT_SECRET;
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

if (!JWT_SECRET) {
  logger.warn('JWT_SECRET环境变量未设置，使用默认值（仅限开发环境）');
}

/**
 * 生成JWT令牌
 * @param {Object} payload - 载荷数据
 * @returns {string} JWT令牌
 */
export function generateToken(payload) {
  try {
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
    logger.debug(`令牌生成成功: ${payload.userId || payload.username}`);
    return token;
  } catch (error) {
    logger.error('生成令牌失败:', error);
    throw new Error('令牌生成失败');
  }
}

/**
 * 验证JWT令牌
 * @param {string} token - JWT令牌
 * @returns {Object} 解码后的令牌数据
 */
export function verifyToken(token) {
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    logger.debug(`令牌验证成功: ${decoded.userId || decoded.username}`);
    return decoded;
  } catch (error) {
    logger.error('令牌验证失败:', error);
    
    if (error.name === 'TokenExpiredError') {
      throw new Error('令牌已过期');
    } else if (error.name === 'JsonWebTokenError') {
      throw new Error('无效的令牌');
    } else {
      throw new Error('令牌验证失败');
    }
  }
}

/**
 * 从请求头中提取令牌
 * @param {Object} req - Express请求对象
 * @returns {string|null} 令牌或null
 */
export function extractTokenFromHeader(req) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  
  return authHeader.replace('Bearer ', '');
}

/**
 * 解码令牌（不验证）
 * @param {string} token - JWT令牌
 * @returns {Object} 解码后的载荷
 */
export function decodeToken(token) {
  try {
    return jwt.decode(token);
  } catch (error) {
    logger.error('解码令牌失败:', error);
    throw new Error('令牌解码失败');
  }
}