import { useState, useEffect } from 'react';
import { api } from '../services/api';
import DynastyCard from '../components/DynastyCard';

export default function Dynasties() {
  const [dynasties, setDynasties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadDynasties();
  }, []);

  const loadDynasties = async () => {
    try {
      const response = await api.getDynasties();
      setDynasties(response.data);
    } catch (error) {
      console.error('加载朝代失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredDynasties = dynasties.filter(d => {
    if (filter === 'all') return true;
    if (filter === 'incomplete') return d.completeness < 70;
    if (filter === 'complete') return d.completeness >= 70;
    return true;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dynasty-gold mb-4">中国历史朝代</h1>
          <p className="text-dynasty-paper/60 max-w-2xl mx-auto">
            从夏商周到明清，探索五千年华夏文明的辉煌历程
          </p>
        </div>

        {/* 筛选器 */}
        <div className="flex justify-center gap-4 mb-8">
          {[
            { value: 'all', label: '全部' },
            { value: 'incomplete', label: '待完善' },
            { value: 'complete', label: '已完善' }
          ].map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === option.value
                  ? 'bg-dynasty-gold text-dynasty-ink'
                  : 'bg-dynasty-ink border border-dynasty-gold/30 text-dynasty-gold hover:bg-dynasty-gold/10'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* 时间轴视图 */}
        <div className="relative">
          {/* 中央时间线 */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-dynasty-gold via-dynasty-bronze to-dynasty-gold/30 hidden lg:block" />

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="card-ancient animate-pulse">
                  <div className="h-8 bg-dynasty-gold/20 rounded mb-4" />
                  <div className="h-4 bg-dynasty-gold/10 rounded mb-2" />
                  <div className="h-4 bg-dynasty-gold/10 rounded w-2/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredDynasties.map((dynasty, index) => (
                <div 
                  key={dynasty.id} 
                  className="animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <DynastyCard dynasty={dynasty} />
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 空状态 */}
        {!loading && filteredDynasties.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dynasty-paper/50">没有找到符合条件的朝代</p>
          </div>
        )}
      </div>
    </div>
  );
}
