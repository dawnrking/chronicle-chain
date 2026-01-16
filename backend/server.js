import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { v4 as uuidv4 } from 'uuid';
import { dynasties, getDynastyById } from './data/dynastiesData.js';
import { emperors, getEmperorsByDynasty, getEmperorById } from './data/emperorsData.js';
import { events, getEventsByDynasty, getEventById, getPendingEvents } from './data/eventsData.js';
import { figures, getFiguresByDynasty, getFigureById, getPendingFigures } from './data/figuresData.js';
import { aiService } from './services/aiService.js';
import { blockchainService } from './services/blockchainService.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// 存储用户提交的内容（生产环境应使用数据库）
const submissions = new Map();
const userContributions = new Map();

// ==================== 历史数据API ====================

/**
 * 获取所有朝代列表
 */
app.get('/api/dynasties', (req, res) => {
  const dynastyList = dynasties.map(d => ({
    id: d.id,
    name: d.name,
    period: d.period,
    duration: d.duration,
    description: d.description,
    capital: d.capital,
    completeness: d.completeness
  }));
  res.json({ success: true, data: dynastyList });
});

/**
 * 获取朝代详情（包含帝王、事件、人物）
 */
app.get('/api/dynasties/:id', (req, res) => {
  const dynasty = getDynastyById(req.params.id);
  if (!dynasty) {
    return res.status(404).json({ success: false, error: '朝代不存在' });
  }
  
  // 获取该朝代的帝王、事件、人物
  const dynastyEmperors = getEmperorsByDynasty(req.params.id);
  const dynastyEvents = getEventsByDynasty(req.params.id);
  const dynastyFigures = getFiguresByDynasty(req.params.id);
  
  res.json({ 
    success: true, 
    data: {
      ...dynasty,
      emperors: dynastyEmperors,
      events: dynastyEvents,
      figures: dynastyFigures
    }
  });
});

/**
 * 获取所有帝王列表
 */
app.get('/api/emperors', (req, res) => {
  const { dynasty } = req.query;
  let result = emperors;
  
  if (dynasty) {
    result = getEmperorsByDynasty(dynasty);
  }
  
  res.json({ success: true, data: result });
});

/**
 * 获取帝王详情
 */
app.get('/api/emperors/:id', (req, res) => {
  const emperor = getEmperorById(req.params.id);
  if (!emperor) {
    return res.status(404).json({ success: false, error: '帝王不存在' });
  }
  res.json({ success: true, data: emperor });
});

/**
 * 获取所有事件列表
 */
app.get('/api/events', (req, res) => {
  const { dynasty, status } = req.query;
  let result = events;
  
  if (dynasty) {
    result = result.filter(e => e.dynasty === dynasty);
  }
  if (status) {
    result = result.filter(e => e.status === status);
  }
  
  res.json({ success: true, data: result });
});

/**
 * 获取事件详情
 */
app.get('/api/events/:id', (req, res) => {
  const event = getEventById(req.params.id);
  if (!event) {
    return res.status(404).json({ success: false, error: '事件不存在' });
  }
  res.json({ success: true, data: event });
});

/**
 * 获取所有人物列表
 */
app.get('/api/figures', (req, res) => {
  const { dynasty, category, status } = req.query;
  let result = figures;
  
  if (dynasty) {
    result = result.filter(f => f.dynasty === dynasty);
  }
  if (category) {
    result = result.filter(f => f.category === category);
  }
  if (status) {
    result = result.filter(f => f.status === status);
  }
  
  res.json({ success: true, data: result });
});

/**
 * 获取人物详情
 */
app.get('/api/figures/:id', (req, res) => {
  const figure = getFigureById(req.params.id);
  if (!figure) {
    return res.status(404).json({ success: false, error: '人物不存在' });
  }
  res.json({ success: true, data: figure });
});

/**
 * 获取待补充内容
 */
app.get('/api/pending-content', (req, res) => {
  const { dynasty } = req.query;
  let pendingEvts = getPendingEvents();
  let pendingFigs = getPendingFigures();
  
  if (dynasty) {
    pendingEvts = pendingEvts.filter(e => e.dynasty === dynasty);
    pendingFigs = pendingFigs.filter(f => f.dynasty === dynasty);
  }
  
  res.json({ 
    success: true, 
    data: {
      events: pendingEvts,
      figures: pendingFigs
    }
  });
});

// ==================== 用户贡献API ====================

/**
 * 提交历史内容
 */
app.post('/api/submit', async (req, res) => {
  try {
    const { userAddress, eventId, content, dynasty, title } = req.body;

    if (!userAddress || !content) {
      return res.status(400).json({ success: false, error: '缺少必要参数' });
    }

    // 使用AI审核内容
    const review = await aiService.reviewContent(content, dynasty, title);

    const submissionId = uuidv4();
    const submission = {
      id: submissionId,
      userAddress,
      eventId,
      content,
      dynasty,
      title,
      review,
      status: review.approved ? 'approved' : 'pending_review',
      createdAt: new Date().toISOString()
    };

    submissions.set(submissionId, submission);

    // 如果审核通过，发放奖励
    let reward = null;
    let nft = null;

    if (review.approved) {
      // 根据评分计算奖励
      const baseReward = 10;
      const bonusReward = Math.floor(review.score / 10);
      const totalReward = baseReward + bonusReward;

      // 发放代币奖励
      reward = await blockchainService.rewardUser(
        userAddress,
        totalReward,
        'content_submission'
      );

      // 如果内容质量高，铸造NFT
      if (review.score >= 70) {
        nft = await blockchainService.mintHistoryNFT(
          userAddress,
          title || '历史碎片',
          dynasty || '未知朝代',
          submissionId,
          review.rarity,
          `https://chronicle-chain.io/nft/${submissionId}`
        );
      }

      // 记录用户贡献
      if (!userContributions.has(userAddress)) {
        userContributions.set(userAddress, []);
      }
      userContributions.get(userAddress).push(submissionId);
    }

    res.json({
      success: true,
      data: {
        submissionId,
        review,
        reward,
        nft
      }
    });
  } catch (error) {
    console.error('提交处理失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * 使用AI完善内容
 */
app.post('/api/enhance', async (req, res) => {
  try {
    const { content, dynasty, title } = req.body;

    if (!content) {
      return res.status(400).json({ success: false, error: '缺少内容' });
    }

    const enhanced = await aiService.enhanceContent(content, dynasty, title);
    res.json({ success: true, data: enhanced });
  } catch (error) {
    console.error('内容完善失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * 生成历史问答
 */
app.post('/api/quiz', async (req, res) => {
  try {
    const { dynasty, topic } = req.body;
    const quiz = await aiService.generateQuiz(dynasty, topic);
    res.json({ success: true, data: quiz });
  } catch (error) {
    console.error('问答生成失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== 用户数据API ====================

/**
 * 获取用户统计信息
 */
app.get('/api/user/:address/stats', async (req, res) => {
  try {
    const { address } = req.params;
    const stats = await blockchainService.getUserStats(address);
    const contributions = userContributions.get(address) || [];
    
    res.json({
      success: true,
      data: {
        ...stats,
        submissionCount: contributions.length
      }
    });
  } catch (error) {
    console.error('获取用户统计失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * 获取用户NFT列表
 */
app.get('/api/user/:address/nfts', async (req, res) => {
  try {
    const { address } = req.params;
    const result = await blockchainService.getUserNFTs(address);
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('获取NFT列表失败:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * 获取用户提交历史
 */
app.get('/api/user/:address/submissions', (req, res) => {
  const { address } = req.params;
  const userSubmissionIds = userContributions.get(address) || [];
  const userSubmissions = userSubmissionIds.map(id => submissions.get(id)).filter(Boolean);
  
  res.json({ success: true, data: userSubmissions });
});

// ==================== 排行榜API ====================

/**
 * 获取贡献排行榜
 */
app.get('/api/leaderboard', (req, res) => {
  const leaderboard = [];
  
  for (const [address, submissionIds] of userContributions.entries()) {
    const userSubmissions = submissionIds.map(id => submissions.get(id)).filter(Boolean);
    const approvedCount = userSubmissions.filter(s => s.status === 'approved').length;
    const totalScore = userSubmissions.reduce((sum, s) => sum + (s.review?.score || 0), 0);
    
    leaderboard.push({
      address,
      contributions: submissionIds.length,
      approvedCount,
      totalScore,
      averageScore: submissionIds.length > 0 ? Math.round(totalScore / submissionIds.length) : 0
    });
  }
  
  // 按贡献数量排序
  leaderboard.sort((a, b) => b.contributions - a.contributions);
  
  res.json({ success: true, data: leaderboard.slice(0, 100) });
});

// ==================== 服务启动 ====================

async function startServer() {
  // 初始化服务
  aiService.initialize();
  await blockchainService.initialize();

  app.listen(PORT, () => {
    console.log(`
╔════════════════════════════════════════════════╗
║                                                ║
║     🏛️  华夏史记链 - ChronicleChain API        ║
║                                                ║
║     服务器运行在: http://localhost:${PORT}        ║
║                                                ║
╚════════════════════════════════════════════════╝
    `);
  });
}

startServer();
