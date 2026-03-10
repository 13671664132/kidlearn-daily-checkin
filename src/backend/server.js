const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// 启用CORS
app.use(cors());

// 解析JSON请求体
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务 - 前端public目录
app.use('/public', express.static(path.join(__dirname, '../frontend/public')));
app.use('/assets', express.static(path.join(__dirname, '../frontend/public')));

// API路由 (模拟数据，用于原型演示)
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'KidLearn API is running', timestamp: new Date().toISOString() });
});

app.get('/api/prototypes', (req, res) => {
  const prototypes = [
    { name: '日历学习计划', path: '/public/calendar-prototype.html' },
    { name: '学习内容管理', path: '/public/content-management-prototype.html' },
    { name: '积分系统', path: '/public/points-system-prototype.html' },
    { name: '英语单词本', path: '/public/vocabulary-prototype.html' },
    { name: '家长管理后台', path: '/public/parent-dashboard-prototype.html' },
    { name: '测验功能模块', path: '/public/quiz-prototype.html' }
  ];
  res.json({ prototypes });
});

// 模拟用户认证API
app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  
  // 模拟验证
  if (username && password) {
    res.json({
      success: true,
      user: {
        id: 'user-001',
        displayName: username,
        email: `${username}@example.com`,
        role: 'parent',
        currentPoints: 150,
        currentLevel: 3,
        streakDays: 7
      },
      token: 'mock-jwt-token-123456'
    });
  } else {
    res.status(401).json({ success: false, message: '用户名或密码错误' });
  }
});

// 默认路由 - 提供原型列表页面
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="zh-CN">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>儿童学习打卡网站 - 原型列表</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 40px; background: #f5f9ff; color: #333; }
        .container { max-width: 800px; margin: 0 auto; }
        h1 { color: #0066cc; }
        .prototype-list { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; margin-top: 30px; }
        .prototype-card { background: white; border-radius: 12px; padding: 20px; box-shadow: 0 4px 12px rgba(0, 102, 204, 0.1); transition: transform 0.3s; }
        .prototype-card:hover { transform: translateY(-5px); box-shadow: 0 8px 24px rgba(0, 102, 204, 0.2); }
        .prototype-card h3 { margin-top: 0; color: #003366; }
        .btn { display: inline-block; background: #0066cc; color: white; padding: 10px 20px; border-radius: 8px; text-decoration: none; font-weight: bold; margin-top: 10px; }
        .btn:hover { background: #0052a3; }
        .status { color: #00cc66; font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>儿童学习打卡网站 - 原型列表</h1>
        <p>当前项目状态: <span class="status">静态原型阶段</span></p>
        <p>已完成的6个核心模块原型，点击下方卡片访问：</p>
        
        <div class="prototype-list">
          <div class="prototype-card">
            <h3>📅 日历学习计划</h3>
            <p>管理每日学习计划，打卡记录，多用户隔离</p>
            <a href="/public/calendar-prototype.html" class="btn">访问原型</a>
          </div>
          <div class="prototype-card">
            <h3>📚 学习内容管理</h3>
            <p>学科库管理，内容下载，AI驱动内容生成</p>
            <a href="/public/content-management-prototype.html" class="btn">访问原型</a>
          </div>
          <div class="prototype-card">
            <h3>🏆 积分系统</h3>
            <p>计时打卡积分，奥特曼等级系统，多用户隔离</p>
            <a href="/public/points-system-prototype.html" class="btn">访问原型</a>
          </div>
          <div class="prototype-card">
            <h3>🔤 英语单词本</h3>
            <p>单词库管理，记忆曲线复习，积分奖励</p>
            <a href="/public/vocabulary-prototype.html" class="btn">访问原型</a>
          </div>
          <div class="prototype-card">
            <h3>👨‍👩‍👧‍👦 家长管理后台</h3>
            <p>儿童账户管理，学习进度监控，积分扣除</p>
            <a href="/public/parent-dashboard-prototype.html" class="btn">访问原型</a>
          </div>
          <div class="prototype-card">
            <h3>📝 测验功能模块</h3>
            <p>学科测验，答题评分，积分奖励系统</p>
            <a href="/public/quiz-prototype.html" class="btn">访问原型</a>
          </div>
        </div>
        
        <div style="margin-top: 40px; padding: 20px; background: #e6f2ff; border-radius: 12px;">
          <h3>本地开发环境说明</h3>
          <p><strong>启动服务:</strong> <code>npm start</code> 或 <code>./start.sh</code></p>
          <p><strong>服务地址:</strong> <a href="http://localhost:3000">http://localhost:3000</a></p>
          <p><strong>API健康检查:</strong> <a href="http://localhost:3000/api/health">http://localhost:3000/api/health</a></p>
          <p><strong>注意事项:</strong> 当前为静态原型阶段，后端API为模拟数据。真实后端功能待环境问题解决后实现。</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`🚀 儿童学习打卡网站服务已启动`);
  console.log(`📁 本地访问: http://localhost:${PORT}`);
  console.log(`🌐 原型列表: http://localhost:${PORT}`);
  console.log(`🔧 API健康检查: http://localhost:${PORT}/api/health`);
  console.log(`\n📋 可用原型:`);
  console.log(`  📅 日历学习计划: http://localhost:${PORT}/public/calendar-prototype.html`);
  console.log(`  📚 学习内容管理: http://localhost:${PORT}/public/content-management-prototype.html`);
  console.log(`  🏆 积分系统: http://localhost:${PORT}/public/points-system-prototype.html`);
  console.log(`  🔤 英语单词本: http://localhost:${PORT}/public/vocabulary-prototype.html`);
  console.log(`  👨‍👩‍👧‍👦 家长管理后台: http://localhost:${PORT}/public/parent-dashboard-prototype.html`);
  console.log(`  📝 测验功能模块: http://localhost:${PORT}/public/quiz-prototype.html`);
});