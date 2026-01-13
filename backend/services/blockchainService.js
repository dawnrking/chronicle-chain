import { ethers } from 'ethers';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * 区块链服务 - 处理代币奖励和NFT铸造
 */
class BlockchainService {
  constructor() {
    this.provider = null;
    this.signer = null;
    this.chronicleToken = null;
    this.historyNFT = null;
    this.initialized = false;
  }

  async initialize() {
    try {
      const rpcUrl = process.env.RPC_URL || 'http://127.0.0.1:8545';
      this.provider = new ethers.JsonRpcProvider(rpcUrl);

      if (process.env.PRIVATE_KEY) {
        this.signer = new ethers.Wallet(process.env.PRIVATE_KEY, this.provider);
      } else {
        // 开发模式：使用本地节点的第一个账户
        const accounts = await this.provider.listAccounts();
        if (accounts.length > 0) {
          this.signer = await this.provider.getSigner(0);
        }
      }

      // 加载合约ABI和地址
      await this.loadContracts();
      this.initialized = true;
      console.log('✅ 区块链服务初始化成功');
    } catch (error) {
      console.warn('⚠️ 区块链服务初始化失败，使用模拟模式:', error.message);
      this.initialized = false;
    }
  }

  async loadContracts() {
    try {
      // 尝试加载部署地址
      const addressPath = path.join(__dirname, '../../contracts/deployed-addresses.json');
      
      if (fs.existsSync(addressPath)) {
        const addresses = JSON.parse(fs.readFileSync(addressPath, 'utf8'));
        
        // 加载合约ABI
        const tokenArtifact = JSON.parse(
          fs.readFileSync(
            path.join(__dirname, '../../contracts/artifacts/contracts/ChronicleToken.sol/ChronicleToken.json'),
            'utf8'
          )
        );
        
        const nftArtifact = JSON.parse(
          fs.readFileSync(
            path.join(__dirname, '../../contracts/artifacts/contracts/HistoryNFT.sol/HistoryNFT.json'),
            'utf8'
          )
        );

        this.chronicleToken = new ethers.Contract(
          addresses.ChronicleToken,
          tokenArtifact.abi,
          this.signer
        );

        this.historyNFT = new ethers.Contract(
          addresses.HistoryNFT,
          nftArtifact.abi,
          this.signer
        );

        console.log('📜 合约加载成功');
        console.log(`   ChronicleToken: ${addresses.ChronicleToken}`);
        console.log(`   HistoryNFT: ${addresses.HistoryNFT}`);
      } else {
        console.warn('⚠️ 未找到合约部署地址，请先运行部署脚本');
      }
    } catch (error) {
      console.warn('⚠️ 合约加载失败:', error.message);
    }
  }

  /**
   * 发放代币奖励
   */
  async rewardUser(userAddress, amount, contributionType) {
    if (!this.initialized || !this.chronicleToken) {
      console.log(`[模拟] 奖励用户 ${userAddress}: ${amount} SJB (${contributionType})`);
      return { success: true, simulated: true, amount };
    }

    try {
      const amountWei = ethers.parseEther(amount.toString());
      const tx = await this.chronicleToken.rewardContribution(
        userAddress,
        amountWei,
        contributionType
      );
      const receipt = await tx.wait();
      
      return {
        success: true,
        txHash: receipt.hash,
        amount
      };
    } catch (error) {
      console.error('奖励发放失败:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * 铸造历史碎片NFT
   */
  async mintHistoryNFT(userAddress, title, dynasty, contentHash, rarity, tokenURI) {
    if (!this.initialized || !this.historyNFT) {
      console.log(`[模拟] 铸造NFT给 ${userAddress}: ${title}`);
      return { 
        success: true, 
        simulated: true, 
        tokenId: Math.floor(Math.random() * 10000) 
      };
    }

    try {
      const rarityMap = {
        'common': 0,
        'uncommon': 1,
        'rare': 2,
        'epic': 3,
        'legendary': 4
      };

      const tx = await this.historyNFT.mintFragment(
        userAddress,
        title,
        dynasty,
        contentHash,
        rarityMap[rarity] || 0,
        tokenURI
      );
      const receipt = await tx.wait();
      
      // 从事件中获取tokenId
      const event = receipt.logs.find(log => {
        try {
          return this.historyNFT.interface.parseLog(log)?.name === 'FragmentMinted';
        } catch {
          return false;
        }
      });

      let tokenId = null;
      if (event) {
        const parsed = this.historyNFT.interface.parseLog(event);
        tokenId = parsed.args.tokenId.toString();
      }

      return {
        success: true,
        txHash: receipt.hash,
        tokenId
      };
    } catch (error) {
      console.error('NFT铸造失败:', error);
      return { success: false, error: error.message };
    }
  }

  /**
   * 获取用户统计信息
   */
  async getUserStats(userAddress) {
    if (!this.initialized || !this.chronicleToken) {
      return {
        balance: '0',
        contributions: 0,
        totalEarned: '0',
        nftCount: 0,
        simulated: true
      };
    }

    try {
      const [balance, contributions, totalEarned] = await this.chronicleToken.getUserStats(userAddress);
      const nftCount = await this.historyNFT.balanceOf(userAddress);

      return {
        balance: ethers.formatEther(balance),
        contributions: Number(contributions),
        totalEarned: ethers.formatEther(totalEarned),
        nftCount: Number(nftCount)
      };
    } catch (error) {
      console.error('获取用户统计失败:', error);
      return { error: error.message };
    }
  }

  /**
   * 获取用户的NFT列表
   */
  async getUserNFTs(userAddress) {
    if (!this.initialized || !this.historyNFT) {
      return { nfts: [], simulated: true };
    }

    try {
      const tokenIds = await this.historyNFT.getUserFragments(userAddress);
      const nfts = [];

      for (const tokenId of tokenIds) {
        const fragment = await this.historyNFT.getFragment(tokenId);
        nfts.push({
          tokenId: tokenId.toString(),
          title: fragment.title,
          dynasty: fragment.dynasty,
          rarity: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'][fragment.rarity],
          contributor: fragment.contributor,
          createdAt: new Date(Number(fragment.createdAt) * 1000).toISOString(),
          isVerified: fragment.isVerified,
          verifications: Number(fragment.verifications)
        });
      }

      return { nfts };
    } catch (error) {
      console.error('获取NFT列表失败:', error);
      return { error: error.message };
    }
  }
}

export const blockchainService = new BlockchainService();
