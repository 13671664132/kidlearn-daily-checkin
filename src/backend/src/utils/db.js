import { PrismaClient } from '@prisma/client';
import logger from './logger.js';

// 创建全局Prisma客户端实例
const prisma = new PrismaClient({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'info', 'warn', 'error'] 
    : ['error']
});

// 数据库连接健康检查
export async function checkDatabaseConnection() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    logger.info('数据库连接成功');
    return true;
  } catch (error) {
    logger.error('数据库连接失败:', error);
    return false;
  }
}

// 优雅关闭
export async function disconnectDatabase() {
  try {
    await prisma.$disconnect();
    logger.info('数据库连接已关闭');
  } catch (error) {
    logger.error('关闭数据库连接时出错:', error);
    await prisma.$disconnect();
  }
}

// 导出Prisma客户端实例
export { prisma };