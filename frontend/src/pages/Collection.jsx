import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useWallet } from '../contexts/WalletContext';
import NFTCard from '../components/NFTCard';

export default function Collection() {
  const { account, isConnected, connect } = useWallet();
  const [stats, setStats] = useState(null);
  const [nfts, setNfts] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('nfts');

  useEffect(() => {
    if (account) {
      loadUserData();
    } else {
      setLoading(false);
    }
  }, [account]);

  const loadUserData = async () => {
    try {
      const [statsRes, nftsRes, submissionsRes] = await Promise.all([
        api.getUserStats(account),
        api.getUserNFTs(account),
        api.getUserSubmissions(account)
      ]);
      
      setStats(statsRes.data);
      setNfts(nftsRes.data.nfts || []);
      setSubmissions(submissionsRes.data || []);
    } catch (error) {
      console.error('加载用户数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <div className="card-ancient text-center max-w-md">
          <div className="text-6xl mb-4">🔐</div>
          <h2 className="text-2xl font-bold text-dynasty-gold mb-4">连接钱包查看收藏</h2>
          <p className="text-dynasty-paper/60 mb-6">
            连接您的钱包以查看您的代币余额、NFT收藏和贡献历史
          </p>
          <button onClick={connect} className="btn-dynasty">
            连接钱包
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dynasty-gold mb-4">我的收藏</h1>
          <p className="text-dynasty-paper/60">
            查看您的代币、NFT和贡献记录
          </p>
        </div>

        {/* 统计卡片 */}
        {stats && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="card-ancient text-center">
              <p className="text-3xl font-bold text-dynasty-gold">
                {parseFloat(stats.balance || 0).toFixed(2)}
              </p>
              <p className="text-sm text-dynasty-paper/50">SJB 余额</p>
            </div>
            <div className="card-ancient text-center">
              <p className="text-3xl font-bold text-dynasty-gold">{stats.nftCount || 0}</p>
              <p className="text-sm text-dynasty-paper/50">NFT 数量</p>
            </div>
            <div className="card-ancient text-center">
              <p className="text-3xl font-bold text-dynasty-gold">{stats.contributions || 0}</p>
              <p className="text-sm text-dynasty-paper/50">贡献次数</p>
            </div>
            <div className="card-ancient text-center">
              <p className="text-3xl font-bold text-dynasty-gold">
                {parseFloat(stats.totalEarned || 0).toFixed(2)}
              </p>
              <p className="text-sm text-dynasty-paper/50">累计获得 SJB</p>
            </div>
          </div>
        )}

        {/* Tab切换 */}
        <div className="flex justify-center gap-4 mb-8">
          {[
            { value: 'nfts', label: 'NFT收藏', count: nfts.length },
            { value: 'submissions', label: '贡献历史', count: submissions.length }
          ].map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              className={`px-6 py-3 rounded-lg transition-colors ${
                activeTab === tab.value
                  ? 'bg-dynasty-gold text-dynasty-ink'
                  : 'border border-dynasty-gold/30 text-dynasty-gold hover:bg-dynasty-gold/10'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="card-ancient animate-pulse h-64" />
            ))}
          </div>
        ) : (
          <>
            {/* NFT收藏 */}
            {activeTab === 'nfts' && (
              <>
                {nfts.length > 0 ? (
                  <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {nfts.map(nft => (
                      <NFTCard key={nft.tokenId} nft={nft} />
                    ))}
                  </div>
                ) : (
                  <div className="card-ancient text-center py-12">
                    <div className="text-6xl mb-4">🎨</div>
                    <p className="text-dynasty-paper/50 mb-2">还没有NFT收藏</p>
                    <p className="text-sm text-dynasty-paper/30">
                      提交高质量的历史内容即可获得独特的历史碎片NFT
                    </p>
                  </div>
                )}
              </>
            )}

            {/* 贡献历史 */}
            {activeTab === 'submissions' && (
              <>
                {submissions.length > 0 ? (
                  <div className="space-y-4">
                    {submissions.map(submission => (
                      <div key={submission.id} className="card-ancient">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h3 className="font-bold text-dynasty-paper">{submission.title}</h3>
                            <p className="text-sm text-dynasty-paper/50">{submission.dynasty}</p>
                          </div>
                          <span className={`px-3 py-1 rounded text-xs ${
                            submission.status === 'approved' 
                              ? 'bg-dynasty-jade/20 text-dynasty-jade'
                              : 'bg-dynasty-gold/20 text-dynasty-gold'
                          }`}>
                            {submission.status === 'approved' ? '已通过' : '审核中'}
                          </span>
                        </div>
                        
                        <p className="text-dynasty-paper/60 text-sm mb-3 line-clamp-2">
                          {submission.content}
                        </p>

                        <div className="flex justify-between items-center text-xs text-dynasty-paper/40">
                          <span>评分: {submission.review?.score || '-'}</span>
                          <span>{new Date(submission.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card-ancient text-center py-12">
                    <div className="text-6xl mb-4">📝</div>
                    <p className="text-dynasty-paper/50 mb-2">还没有贡献记录</p>
                    <p className="text-sm text-dynasty-paper/30">
                      开始贡献历史内容，获得代币奖励
                    </p>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}
