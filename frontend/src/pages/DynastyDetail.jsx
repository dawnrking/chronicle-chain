import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useWallet } from '../hooks/useWallet';
import EventCard from '../components/EventCard';
import SubmitModal from '../components/SubmitModal';

export default function DynastyDetail() {
  const { id } = useParams();
  const { account } = useWallet();
  const [dynasty, setDynasty] = useState(null);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const [dynastyRes, contentRes] = await Promise.all([
        api.getDynasty(id),
        api.getPendingContent(id)
      ]);
      
      setDynasty(dynastyRes.data);
      setEvents(contentRes.data.events);
    } catch (error) {
      console.error('加载数据失败:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="animate-pulse">
            <div className="h-12 bg-dynasty-gold/20 rounded w-1/3 mb-4" />
            <div className="h-6 bg-dynasty-gold/10 rounded w-1/2 mb-8" />
            <div className="grid md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="card-ancient h-48" />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!dynasty) {
    return (
      <div className="min-h-screen py-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-dynasty-paper/50 mb-4">朝代不存在</p>
          <Link to="/dynasties" className="text-dynasty-gold hover:underline">
            返回朝代列表
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* 面包屑 */}
        <nav className="mb-6 text-sm">
          <Link to="/dynasties" className="text-dynasty-paper/50 hover:text-dynasty-gold">
            朝代
          </Link>
          <span className="mx-2 text-dynasty-paper/30">/</span>
          <span className="text-dynasty-gold">{dynasty.name}</span>
        </nav>

        {/* 朝代头部 */}
        <div className="card-ancient mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-dynasty-gold mb-2">{dynasty.name}</h1>
              <p className="text-dynasty-paper/50">{dynasty.period}</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-sm text-dynasty-paper/50">历史完整度</p>
                <p className="text-2xl font-bold text-dynasty-gold">{dynasty.completeness}%</p>
              </div>
              <div className="w-32 h-3 bg-dynasty-ink rounded-full overflow-hidden">
                <div 
                  className="h-full bg-dynasty-gold transition-all"
                  style={{ width: `${dynasty.completeness}%` }}
                />
              </div>
            </div>
          </div>
          
          <p className="text-dynasty-paper/70 mt-4">{dynasty.description}</p>

          {/* 关键信息 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 pt-6 border-t border-dynasty-gold/20">
            {dynasty.capital && (
              <div>
                <p className="text-xs text-dynasty-paper/50">都城</p>
                <p className="text-dynasty-paper">{dynasty.capital}</p>
              </div>
            )}
            {dynasty.emperors && (
              <div>
                <p className="text-xs text-dynasty-paper/50">帝王数量</p>
                <p className="text-dynasty-paper">{dynasty.emperors.length} 位</p>
              </div>
            )}
            {dynasty.keyFigures && (
              <div>
                <p className="text-xs text-dynasty-paper/50">重要人物</p>
                <p className="text-dynasty-paper">{dynasty.keyFigures.length} 位</p>
              </div>
            )}
            {dynasty.subPeriods && (
              <div>
                <p className="text-xs text-dynasty-paper/50">历史时期</p>
                <p className="text-dynasty-paper">{dynasty.subPeriods.join('、')}</p>
              </div>
            )}
          </div>
        </div>

        {/* 待补充内容 */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-dynasty-gold">待补充的历史</h2>
            <span className="text-dynasty-paper/50 text-sm">{events.length} 个待补充事件</span>
          </div>

          {events.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {events.map(event => (
                <EventCard 
                  key={event.id} 
                  event={event}
                  onContribute={() => setSelectedEvent(event)}
                />
              ))}
            </div>
          ) : (
            <div className="card-ancient text-center py-12">
              <p className="text-dynasty-paper/50">该朝代暂无待补充内容</p>
              <p className="text-sm text-dynasty-paper/30 mt-2">感谢所有贡献者的努力！</p>
            </div>
          )}
        </div>

        {/* 缺失信息 */}
        {dynasty.missingInfo && dynasty.missingInfo.length > 0 && (
          <div className="card-ancient">
            <h3 className="text-xl font-bold text-dynasty-gold mb-4">需要补充的领域</h3>
            <div className="flex flex-wrap gap-3">
              {dynasty.missingInfo.map((info, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 rounded-lg bg-dynasty-gold/10 text-dynasty-paper/70 text-sm"
                >
                  {info}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 帝王列表 */}
        {dynasty.emperors && dynasty.emperors.length > 0 && (
          <div className="card-ancient mt-8">
            <h3 className="text-xl font-bold text-dynasty-gold mb-4">帝王列表</h3>
            <div className="flex flex-wrap gap-2">
              {dynasty.emperors.map((emperor, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 rounded bg-dynasty-ink text-dynasty-paper/70 text-sm"
                >
                  {emperor}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* 重要人物 */}
        {dynasty.keyFigures && dynasty.keyFigures.length > 0 && (
          <div className="card-ancient mt-8">
            <h3 className="text-xl font-bold text-dynasty-gold mb-4">重要人物</h3>
            <div className="flex flex-wrap gap-2">
              {dynasty.keyFigures.map((figure, index) => (
                <span 
                  key={index}
                  className="px-3 py-1 rounded bg-dynasty-jade/20 text-dynasty-jade text-sm"
                >
                  {figure}
                </span>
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
            loadData();
          }}
        />
      )}
    </div>
  );
}
