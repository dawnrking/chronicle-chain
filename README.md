# 华夏史记链 (ChronicleChain)

> 用区块链铭刻历史，用AI完善记忆

一个结合 Web3 和 AI 技术的中国历史教育平台。用户可以通过补充历史内容获得代币奖励和独特的 NFT 数字收藏品。

## ✨ 核心功能

- **📚 历史探索**: 浏览从夏朝到清朝的完整中国历史朝代
- **✍️ 内容贡献**: 补充历史事件、人物资料，获得代币奖励
- **🤖 AI 审核**: AI 自动审核和完善用户提交的历史内容
- **🎨 NFT 收藏**: 高质量贡献可铸造成独特的历史碎片 NFT
- **🏆 排行榜**: 展示顶级历史贡献者

## 🛠️ 技术栈

### 前端
- React 18 + Vite
- TailwindCSS
- React Router
- ethers.js

### 后端
- Node.js + Express
- OpenAI API (AI 内容审核)
- ethers.js (区块链交互)

### 智能合约
- Solidity 0.8.20
- Hardhat
- OpenZeppelin Contracts
- ERC-20 (史记币 SJB)
- ERC-721 (历史碎片 NFT)

## 🚀 快速开始

### 1. 安装依赖

```bash
# 安装所有依赖
npm run install:all
```

### 2. 配置环境变量

```bash
# 复制环境变量模板
cp backend/.env.example backend/.env

# 编辑 .env 文件，填入你的配置
# - OPENAI_API_KEY: OpenAI API密钥 (可选，不填则使用模拟模式)
```

### 3. 启动本地区块链

```bash
# 终端1: 启动 Hardhat 本地节点
npm run node
```

### 4. 部署智能合约

```bash
# 终端2: 编译并部署合约
npm run compile
npm run deploy:local
```

### 5. 启动应用

```bash
# 终端3: 同时启动前后端
npm run dev
```

访问 http://localhost:3000 开始使用！

## 📁 项目结构

```
web3/
├── contracts/              # 智能合约
│   ├── contracts/
│   │   ├── ChronicleToken.sol    # ERC-20 代币合约
│   │   └── HistoryNFT.sol        # ERC-721 NFT合约
│   └── scripts/
│       └── deploy.js             # 部署脚本
├── backend/                # 后端服务
│   ├── data/
│   │   └── historyData.js        # 历史数据
│   ├── services/
│   │   ├── aiService.js          # AI服务
│   │   └── blockchainService.js  # 区块链服务
│   └── server.js                 # Express服务器
├── frontend/               # 前端应用
│   ├── src/
│   │   ├── components/           # 组件
│   │   ├── hooks/                # 自定义Hooks
│   │   ├── pages/                # 页面
│   │   └── services/             # API服务
│   └── index.html
└── package.json
```

## 📜 智能合约

### ChronicleToken (史记币 - SJB)
- ERC-20 代币
- 用于奖励历史内容贡献者
- 奖励类型:
  - 提交内容: 10 SJB
  - 验证内容: 5 SJB
  - 完善事件: 20 SJB
  - 发现线索: 50 SJB

### HistoryNFT (历史碎片)
- ERC-721 NFT
- 稀有度等级: Common, Uncommon, Rare, Epic, Legendary
- 包含历史事件标题、朝代、内容哈希等元数据
- 需要3次验证才能标记为"已验证"

## 🎮 使用流程

1. **连接钱包**: 使用 MetaMask 连接到本地网络
2. **探索历史**: 浏览各个朝代的历史事件
3. **选择任务**: 选择待补充的历史事件或人物
4. **提交内容**: 撰写历史内容，可使用AI辅助完善
5. **获得奖励**: 通过审核后获得 SJB 代币和 NFT

## 🔧 开发命令

```bash
# 安装依赖
npm run install:all

# 启动本地区块链
npm run node

# 编译合约
npm run compile

# 部署合约
npm run deploy:local

# 启动开发服务器
npm run dev

# 仅启动前端
npm run dev:frontend

# 仅启动后端
npm run dev:backend
```

## 🌐 API 接口

### 历史数据
- `GET /api/dynasties` - 获取朝代列表
- `GET /api/dynasties/:id` - 获取朝代详情
- `GET /api/pending-content` - 获取待补充内容
- `GET /api/events/:id` - 获取事件详情

### 用户贡献
- `POST /api/submit` - 提交历史内容
- `POST /api/enhance` - AI完善内容
- `POST /api/quiz` - 生成历史问答

### 用户数据
- `GET /api/user/:address/stats` - 用户统计
- `GET /api/user/:address/nfts` - 用户NFT列表
- `GET /api/user/:address/submissions` - 提交历史

### 排行榜
- `GET /api/leaderboard` - 贡献排行榜

## 🎯 未来规划

- [ ] 添加更多历史朝代和事件
- [ ] 实现历史问答游戏模式
- [ ] 支持多链部署
- [ ] 添加社区投票验证机制
- [ ] 集成 IPFS 存储历史内容
- [ ] 开发移动端应用

## 📄 许可证

MIT License

---

**华夏史记链** - 让每一份历史贡献都成为永恒的数字资产 🏛️
