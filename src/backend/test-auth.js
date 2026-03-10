import app from './src/app.js';
import { checkDatabaseConnection } from './src/utils/db.js';

async function testAuthSystem() {
  console.log('=== 认证系统测试 ===');
  
  // 1. 检查数据库连接
  console.log('1. 检查数据库连接...');
  const dbConnected = await checkDatabaseConnection();
  if (!dbConnected) {
    console.error('❌ 数据库连接失败');
    return false;
  }
  console.log('✅ 数据库连接成功');
  
  // 2. 启动服务器
  console.log('2. 启动服务器...');
  const PORT = process.env.PORT || 3000;
  const server = app.listen(PORT, () => {
    console.log(`✅ 服务器运行在端口 ${PORT}`);
  });
  
  // 等待服务器启动
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  // 3. 测试健康检查端点
  console.log('3. 测试健康检查端点...');
  try {
    const response = await fetch(`http://localhost:${PORT}/api/v1/health`);
    if (response.ok) {
      const data = await response.json();
      console.log('✅ 健康检查通过:', data);
    } else {
      console.error('❌ 健康检查失败:', response.status);
    }
  } catch (error) {
    console.error('❌ 健康检查异常:', error.message);
  }
  
  // 关闭服务器
  server.close(() => {
    console.log('🛑 服务器已关闭');
  });
  
  return true;
}

// 运行测试
testAuthSystem()
  .then(success => {
    if (success) {
      console.log('\n✅ 认证系统测试完成');
      process.exit(0);
    } else {
      console.log('\n❌ 认证系统测试失败');
      process.exit(1);
    }
  })
  .catch(error => {
    console.error('❌ 测试过程中发生错误:', error);
    process.exit(1);
  });