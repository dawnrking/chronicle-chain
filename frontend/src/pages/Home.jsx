import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import DynastyCard from '../components/DynastyCard';

export default function Home() {
  const [dynasties, setDynasties] = useState([]);
  const [stats, setStats] = useState({ totalContributions: 0, totalNFTs: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [dynastyRes, leaderboardRes] = await Promise.all([
        api.getDynasties(),
        api.getLeaderboard()
      ]);
      
      setDynasties(dynastyRes.data);
      
      // 计算统计
      const totalContributions = leaderboardRes.data.reduce((sum, u) => sum + u.contributions, 0);
      setStats({ totalContributions, totalNFTs: totalContributions });
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-dynasty-gold/5 to-transparent" />
        
        <div className="container mx-auto px-4 relative">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-dynasty-gold via-dynasty-paper to-dynasty-bronze bg-clip-text text-transparent">
                华夏史记链
              </span>
            </h1>
            <p className="text-xl text-dynasty-paper/70 mb-8">
              用区块链铭刻历史，用AI完善记忆<br/>
              每一份贡献都将成为永恒的数字收藏
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/contribute" className="btn-dynasty text-lg px-8">
                开始贡献
              </Link>
              <Link 
                to="/dynasties" 
                className="px-8 py-3 rounded-lg border border-dynasty-gold/50 text-dynasty-gold hover:bg-dynasty-gold/10 transition-colors"
              >
                探索历史
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-dynasty-gold/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-dynasty-gold">{dynasties.length}</p>
              <p className="text-dynasty-paper/50 text-sm mt-1">历史朝代</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-dynasty-gold">{stats.totalContributions}</p>
              <p className="text-dynasty-paper/50 text-sm mt-1">历史贡献</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-dynasty-gold">{stats.totalNFTs}</p>
              <p className="text-dynasty-paper/50 text-sm mt-1">NFT铸造</p>
            </div>
            <div className="text-center">
              <p className="text-3xl md:text-4xl font-bold text-dynasty-gold">∞</p>
              <p className="text-dynasty-paper/50 text-sm mt-1">历史价值</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-dynasty-gold mb-12">如何参与</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card-ancient text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dynasty-gold/20 flex items-center justify-center text-3xl">
                📚
              </div>
              <h3 className="text-xl font-bold text-dynasty-paper mb-2">探索历史</h3>
              <p className="text-dynasty-paper/60 text-sm">
                浏览各个朝代的历史事件，发现待补充的历史空白
              </p>
            </div>
            
            <div className="card-ancient text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dynasty-gold/20 flex items-center justify-center text-3xl">
                ✍️
              </div>
              <h3 className="text-xl font-bold text-dynasty-paper mb-2">贡献内容</h3>
              <p className="text-dynasty-paper/60 text-sm">
                提交您了解的历史知识，AI将帮助审核和完善内容
              </p>
            </div>
            
            <div className="card-ancient text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-dynasty-gold/20 flex items-center justify-center text-3xl">
                🏆
              </div>
              <h3 className="text-xl font-bold text-dynasty-paper mb-2">获得奖励</h3>
              <p className="text-dynasty-paper/60 text-sm">
                通过审核后获得史记币(SJB)和独特的历史碎片NFT
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Dynasties */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-dynasty-gold">探索朝代</h2>
            <Link to="/dynasties" className="text-dynasty-gold hover:underline">
              查看全部 →
            </Link>
          </div>
          
          {loading ? (
            <div className="grid md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="card-ancient animate-pulse">
                  <div className="h-8 bg-dynasty-gold/20 rounded mb-4" />
                  <div className="h-4 bg-dynasty-gold/10 rounded mb-2" />
                  <div className="h-4 bg-dynasty-gold/10 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {dynasties.slice(0, 6).map(dynasty => (
                <DynastyCard key={dynasty.id} dynasty={dynasty} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="card-ancient text-center max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-dynasty-gold mb-4">
              成为历史的记录者
            </h2>
            <p className="text-dynasty-paper/60 mb-6">
              连接钱包，开始您的历史贡献之旅。每一份贡献都将被永久记录在区块链上。
            </p>
            <Link to="/contribute" className="btn-dynasty inline-block">
              立即开始
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
