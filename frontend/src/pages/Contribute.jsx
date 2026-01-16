import { useState, useEffect } from 'react';
import { api } from '../services/api';
import { useWallet } from '../contexts/WalletContext';
import EventCard from '../components/EventCard';
import SubmitModal from '../components/SubmitModal';

export default function Contribute() {
  const { account, isConnected, connect } = useWallet();
  const [content, setContent] = useState({ events: [], figures: [] });
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadContent();
  }, []);

  const loadContent = async () => {
    try {
      const response = await api.getPendingContent();
      setContent(response.data);
    } catch (error) {
      console.error('加载内容失败:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredEvents = content.events.filter(e => {
    if (filter === 'all') return true;
    return e.difficulty === filter;
  });

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* 页面标题 */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-dynasty-gold mb-4">贡献历史</h1>
          <p className="text-dynasty-paper/60 max-w-2xl mx-auto">
            选择一个历史事件，分享您的知识，获得代币奖励和独特NFT
          </p>
        </div>

        {/* 未连接钱包提示 */}
        {!isConnected && (
          <div className="card-ancient text-center mb-8">
            <p className="text-dynasty-paper/70 mb-4">连接钱包后即可开始贡献并获得奖励</p>
            <button onClick={connect} className="btn-dynasty">
              连接钱包
            </button>
          </div>
        )}

        {/* 统计卡片 */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="card-ancient text-center">
            <p className="text-3xl font-bold text-dynasty-gold">{content.events.length}</p>
            <p className="text-sm text-dynasty-paper/50">待补充事件</p>
          </div>
          <div className="card-ancient text-center">
            <p className="text-3xl font-bold text-dynasty-gold">{content.figures.length}</p>
            <p className="text-sm text-dynasty-paper/50">待补充人物</p>
          </div>
          <div className="card-ancient text-center">
            <p className="text-3xl font-bold text-dynasty-gold">
              {content.events.reduce((sum, e) => sum + e.reward, 0)}
            </p>
            <p className="text-sm text-dynasty-paper/50">总奖励 SJB</p>
          </div>
          <div className="card-ancient text-center">
            <p className="text-3xl font-bold text-dynasty-jade">∞</p>
            <p className="text-sm text-dynasty-paper/50">NFT机会</p>
          </div>
        </div>

        {/* 难度筛选 */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {[
            { value: 'all', label: '全部', color: 'dynasty-gold' },
            { value: 'easy', label: '简单', color: 'green-400' },
            { value: 'medium', label: '中等', color: 'yellow-400' },
            { value: 'hard', label: '困难', color: 'red-400' }
          ].map(option => (
            <button
              key={option.value}
              onClick={() => setFilter(option.value)}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filter === option.value
                  ? `bg-${option.color} text-dynasty-ink`
                  : `border border-${option.color}/30 text-${option.color} hover:bg-${option.color}/10`
              }`}
              style={{
                backgroundColor: filter === option.value ? 
                  (option.value === 'all' ? '#D4AF37' : 
                   option.value === 'easy' ? '#4ade80' :
                   option.value === 'medium' ? '#facc15' : '#f87171') : 'transparent',
                borderColor: option.value === 'all' ? '#D4AF37' : 
                             option.value === 'easy' ? '#4ade80' :
                             option.value === 'medium' ? '#facc15' : '#f87171',
                color: filter === option.value ? '#1a1a2e' : 
                       (option.value === 'all' ? '#D4AF37' : 
                        option.value === 'easy' ? '#4ade80' :
                        option.value === 'medium' ? '#facc15' : '#f87171')
              }}
            >
              {option.label}
              {option.value !== 'all' && (
                <span className="ml-2 opacity-70">
                  ({content.events.filter(e => e.difficulty === option.value).length})
                </span>
              )}
            </button>
          ))}
        </div>

        {/* 事件列表 */}
        {loading ? (
          <div className="grid md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="card-ancient animate-pulse h-48" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {filteredEvents.map(event => (
              <EventCard
                key={event.id}
                event={event}
                onContribute={() => {
                  if (!isConnected) {
                    connect();
                  } else {
                    setSelectedEvent(event);
                  }
                }}
              />
            ))}
          </div>
        )}

        {/* 空状态 */}
        {!loading && filteredEvents.length === 0 && (
          <div className="text-center py-12">
            <p className="text-dynasty-paper/50">没有找到符合条件的事件</p>
          </div>
        )}

        {/* 人物补充区域 */}
        {content.figures.length > 0 && (
          <div className="mt-12">
            <h2 className="text-2xl font-bold text-dynasty-gold mb-6">待补充历史人物</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {content.figures.map(figure => (
                <div key={figure.id} className="card-ancient">
                  <h3 className="text-xl font-bold text-dynasty-paper mb-2">{figure.name}</h3>
                  <p className="text-sm text-dynasty-paper/50 mb-3">{figure.description}</p>
                  
                  <div className="mb-4">
                    <p className="text-xs text-dynasty-gold mb-2">需要补充：</p>
                    <div className="flex flex-wrap gap-2">
                      {figure.missingInfo.map((info, i) => (
                        <span key={i} className="px-2 py-1 bg-dynasty-gold/10 rounded text-xs text-dynasty-paper/70">
                          {info}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-between items-center pt-4 border-t border-dynasty-gold/20">
                    <span className="text-dynasty-gold font-bold">🪙 {figure.reward} SJB</span>
                    <button 
                      onClick={() => {
                        if (!isConnected) {
                          connect();
                        } else {
                          setSelectedEvent({
                            id: figure.id,
                            title: figure.name,
                            description: figure.description,
                            dynasty: figure.dynasty,
                            reward: figure.reward,
                            hints: figure.missingInfo,
                            difficulty: 'medium'
                          });
                        }
                      }}
                      className="btn-dynasty text-sm py-2"
                    >
                      补充资料
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 提交弹窗 */}
      {selectedEvent && (
        <SubmitModal
          event={selectedEvent}
          userAddress={account}
          onClose={() => setSelectedEvent(null)}
          onSuccess={() => {
            setSelectedEvent(null);
            loadContent();
          }}
        />
      )}
    </div>
  );
}
