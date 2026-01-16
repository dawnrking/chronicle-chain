import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useWallet } from '../contexts/WalletContext';

export default function Leaderboard() {
  const { account, formatAddress } = useWallet();
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaderboard();
  }, []);

  const loadLeaderboard = async () => {
    try {
      const response = await api.getLeaderboard();
      setLeaderboard(response.data);
    } catch (error) {
      console.error('加载排行榜失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRankStyle = (rank) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-300';
    if (rank === 3) return 'text-amber-600';
    return 'text-dynasty-paper/50';
  };

  const getRankIcon = (rank) => {
    if (rank === 1) return '🥇';
    if (rank === 2) return '🥈';
    if (rank === 3) return '🥉';
    return rank;
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dynasty-gold mb-4">贡献排行榜</h1>
          <p className="text-dynasty-paper/60 max-w-2xl mx-auto">
            向历史的记录者们致敬
          </p>
        </div>

        {/* 前三名展示 */}
        {leaderboard.length >= 3 && (
          <div className="flex justify-center items-end gap-4 mb-12">
            {/* 第二名 */}
            <div className="card-ancient text-center w-48 order-1">
              <div className="text-4xl mb-2">🥈</div>
              <p className="font-mono text-sm text-dynasty-paper mb-1">
                {formatAddress(leaderboard[1]?.address)}
              </p>
              <p className="text-2xl font-bold text-gray-300">{leaderboard[1]?.contributions}</p>
              <p className="text-xs text-dynasty-paper/50">贡献</p>
            </div>

            {/* 第一名 */}
            <div className="card-ancient text-center w-56 order-2 transform scale-110 border-dynasty-gold">
              <div className="text-5xl mb-2">🥇</div>
              <p className="font-mono text-sm text-dynasty-paper mb-1">
                {formatAddress(leaderboard[0]?.address)}
              </p>
              <p className="text-3xl font-bold text-yellow-400">{leaderboard[0]?.contributions}</p>
              <p className="text-xs text-dynasty-paper/50">贡献</p>
              <div className="mt-2 pt-2 border-t border-dynasty-gold/30">
                <p className="text-xs text-dynasty-gold">历史先驱</p>
              </div>
            </div>

            {/* 第三名 */}
            <div className="card-ancient text-center w-48 order-3">
              <div className="text-4xl mb-2">🥉</div>
              <p className="font-mono text-sm text-dynasty-paper mb-1">
                {formatAddress(leaderboard[2]?.address)}
              </p>
              <p className="text-2xl font-bold text-amber-600">{leaderboard[2]?.contributions}</p>
              <p className="text-xs text-dynasty-paper/50">贡献</p>
            </div>
          </div>
        )}

        {/* 排行榜列表 */}
        <div className="card-ancient max-w-3xl mx-auto">
          <div className="grid grid-cols-12 gap-4 pb-4 border-b border-dynasty-gold/20 text-sm text-dynasty-paper/50">
            <div className="col-span-1">排名</div>
            <div className="col-span-5">地址</div>
            <div className="col-span-2 text-center">贡献数</div>
            <div className="col-span-2 text-center">通过数</div>
            <div className="col-span-2 text-center">平均分</div>
          </div>

          {loading ? (
            <div className="py-8 text-center text-dynasty-paper/50">加载中...</div>
          ) : leaderboard.length > 0 ? (
            <div className="divide-y divide-dynasty-gold/10">
              {leaderboard.map((user, index) => {
                const rank = index + 1;
                const isCurrentUser = account?.toLowerCase() === user.address?.toLowerCase();
                
                return (
                  <div 
                    key={user.address}
                    className={`grid grid-cols-12 gap-4 py-4 items-center ${
                      isCurrentUser ? 'bg-dynasty-gold/10 -mx-6 px-6 rounded' : ''
                    }`}
                  >
                    <div className={`col-span-1 font-bold ${getRankStyle(rank)}`}>
                      {getRankIcon(rank)}
                    </div>
                    <div className="col-span-5 font-mono text-sm text-dynasty-paper">
                      {formatAddress(user.address)}
                      {isCurrentUser && (
                        <span className="ml-2 text-xs text-dynasty-gold">(你)</span>
                      )}
                    </div>
                    <div className="col-span-2 text-center text-dynasty-gold font-bold">
                      {user.contributions}
                    </div>
                    <div className="col-span-2 text-center text-dynasty-jade">
                      {user.approvedCount}
                    </div>
                    <div className="col-span-2 text-center text-dynasty-paper/70">
                      {user.averageScore}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="py-12 text-center">
              <div className="text-6xl mb-4">🏆</div>
              <p className="text-dynasty-paper/50">还没有贡献者</p>
              <p className="text-sm text-dynasty-paper/30 mt-2">成为第一个历史贡献者吧！</p>
            </div>
          )}
        </div>

        {/* 说明 */}
        <div className="mt-8 text-center text-sm text-dynasty-paper/40">
          <p>排名根据贡献数量计算 · 每日更新</p>
        </div>
      </div>
    </div>
  );
}
