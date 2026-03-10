import userService from './src/services/user.service.js';
import { prisma } from './src/utils/db.js';
import logger from './src/utils/logger.js';

async function cleanupTestData() {
  try {
    // 删除测试用户
    await prisma.user.deleteMany({
      where: {
        username: {
          startsWith: 'test_'
        }
      }
    });
    console.log('🧹 已清理测试数据');
  } catch (error) {
    console.error('清理测试数据时出错:', error);
  }
}

async function testUserService() {
  console.log('=== 用户服务测试 ===\n');
  
  // 清理旧的测试数据
  await cleanupTestData();
  
  // 测试1: 创建家长用户
  console.log('1. 测试创建家长用户...');
  try {
    const parentData = {
      username: 'test_parent',
      email: 'test_parent@example.com',
      password: 'Test123456',
      role: 'parent',
      displayName: '测试家长'
    };
    
    const parent = await userService.createUser(parentData);
    console.log('✅ 家长用户创建成功');
    console.log(`   用户ID: ${parent.id}`);
    console.log(`   用户名: ${parent.username}`);
    console.log(`   角色: ${parent.role}\n`);
  } catch (error) {
    console.error('❌ 创建家长用户失败:', error.message);
    return false;
  }
  
  // 测试2: 创建儿童用户（使用家长邀请码）
  console.log('2. 测试创建儿童用户...');
  try {
    const childData = {
      username: 'test_child',
      email: 'test_child@example.com',
      password: 'Child123456',
      role: 'child',
      parentCode: 'test_parent', // 使用家长用户名作为邀请码
      displayName: '测试儿童',
      age: 8,
      grade: '二年级'
    };
    
    const child = await userService.createUser(childData);
    console.log('✅ 儿童用户创建成功');
    console.log(`   用户ID: ${child.id}`);
    console.log(`   用户名: ${child.username}`);
    console.log(`   角色: ${child.role}`);
    console.log(`   家长ID: ${child.parentId}\n`);
  } catch (error) {
    console.error('❌ 创建儿童用户失败:', error.message);
    return false;
  }
  
  // 测试3: 用户登录
  console.log('3. 测试用户登录...');
  try {
    const authResult = await userService.login('test_parent', 'Test123456');
    console.log('✅ 家长登录成功');
    console.log(`   令牌: ${authResult.token.substring(0, 50)}...`);
    console.log(`   用户: ${authResult.user.username}\n`);
    
    // 保存令牌供后续测试使用
    const parentToken = authResult.token;
    
    // 验证令牌
    const verified = await userService.verifyToken(parentToken);
    console.log('✅ 令牌验证成功');
    console.log(`   用户ID: ${verified.userId}`);
    console.log(`   角色: ${verified.role}\n`);
  } catch (error) {
    console.error('❌ 用户登录失败:', error.message);
    return false;
  }
  
  // 测试4: 获取用户信息
  console.log('4. 测试获取用户信息...');
  try {
    // 首先获取测试用户的ID
    const testParent = await prisma.user.findUnique({
      where: { username: 'test_parent' }
    });
    
    if (!testParent) {
      console.error('❌ 未找到测试用户');
      return false;
    }
    
    const userProfile = await userService.getUserProfile(testParent.id);
    console.log('✅ 获取用户信息成功');
    console.log(`   用户名: ${userProfile.username}`);
    console.log(`   显示名称: ${userProfile.displayName}`);
    console.log(`   邮箱: ${userProfile.email}`);
    console.log(`   当前积分: ${userProfile.currentPoints}\n`);
  } catch (error) {
    console.error('❌ 获取用户信息失败:', error.message);
    return false;
  }
  
  // 测试5: 用户登出
  console.log('5. 测试用户登出...');
  try {
    // 获取一个令牌
    const authResult = await userService.login('test_child', 'Child123456');
    const childToken = authResult.token;
    
    const logoutResult = await userService.logout(childToken);
    console.log('✅ 用户登出成功:', logoutResult);
  } catch (error) {
    console.error('❌ 用户登出失败:', error.message);
    return false;
  }
  
  // 测试6: 生成邀请码
  console.log('6. 测试生成邀请码...');
  try {
    const testParent = await prisma.user.findUnique({
      where: { username: 'test_parent' }
    });
    
    const invitationCode = await userService.generateInvitationCode(testParent.id);
    console.log('✅ 邀请码生成成功');
    console.log(`   邀请码: ${invitationCode}\n`);
  } catch (error) {
    console.error('❌ 生成邀请码失败:', error.message);
    return false;
  }
  
  // 测试7: 切换儿童账户
  console.log('7. 测试切换儿童账户...');
  try {
    const testParent = await prisma.user.findUnique({
      where: { username: 'test_parent' }
    });
    
    const testChild = await prisma.user.findUnique({
      where: { username: 'test_child' }
    });
    
    const switchResult = await userService.switchChildAccount(testParent.id, testChild.id);
    console.log('✅ 切换儿童账户成功');
    console.log(`   新令牌: ${switchResult.token.substring(0, 50)}...`);
    console.log(`   用户: ${switchResult.user.username}\n`);
  } catch (error) {
    console.error('❌ 切换儿童账户失败:', error.message);
    return false;
  }
  
  console.log('🎉 所有用户服务测试通过！\n');
  return true;
}

// 运行测试
testUserService()
  .then(async success => {
    // 清理测试数据
    await cleanupTestData();
    
    if (success) {
      console.log('✅ 用户服务测试完成');
      process.exit(0);
    } else {
      console.log('❌ 用户服务测试失败');
      process.exit(1);
    }
  })
  .catch(async error => {
    console.error('❌ 测试过程中发生错误:', error);
    await cleanupTestData();
    process.exit(1);
  });