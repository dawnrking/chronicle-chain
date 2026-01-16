import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api } from '../services/api';
import { useWallet } from '../contexts/WalletContext';
import EventCard from '../components/EventCard';
import SubmitModal from '../components/SubmitModal';

export default function DynastyDetail() {
  const { id } = useParams();
  const { account } = useWallet();
  const [dynasty, setDynasty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedEmperor, setSelectedEmperor] = useState(null);
  const [selectedFigure, setSelectedFigure] = useState(null);
  const [selectedEventDetail, setSelectedEventDetail] = useState(null);

  useEffect(() => {
    loadData();
  }, [id]);

  const loadData = async () => {
    try {
      const dynastyRes = await api.getDynasty(id);
      setDynasty(dynastyRes.data);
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

  const tabs = [
    { id: 'overview', label: '概览' },
    { id: 'emperors', label: `帝王 (${dynasty.emperors?.length || 0})` },
    { id: 'events', label: `重大事件 (${dynasty.events?.length || 0})` },
    { id: 'figures', label: `著名人物 (${dynasty.figures?.length || 0})` },
    { id: 'contribute', label: '待补充' }
  ];

  const pendingEvents = dynasty.events?.filter(e => e.status === 'pending') || [];
  const verifiedEvents = dynasty.events?.filter(e => e.status === 'verified') || [];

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
              <p className="text-dynasty-paper/50">{dynasty.period} · {dynasty.duration}</p>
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
            <div>
              <p className="text-xs text-dynasty-paper/50">都城</p>
              <p className="text-dynasty-paper">{dynasty.capital}</p>
            </div>
            <div>
              <p className="text-xs text-dynasty-paper/50">疆域</p>
              <p className="text-dynasty-paper text-sm">{dynasty.territory}</p>
            </div>
            {dynasty.subPeriods && (
              <div className="col-span-2">
                <p className="text-xs text-dynasty-paper/50">历史分期</p>
                <div className="flex flex-wrap gap-2 mt-1">
                  {dynasty.subPeriods.map((period, index) => (
                    <span key={index} className="text-sm text-dynasty-paper/70">
                      {period.name}（{period.period}）
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* 标签页导航 */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                activeTab === tab.id
                  ? 'bg-dynasty-gold text-dynasty-ink'
                  : 'bg-dynasty-ink border border-dynasty-gold/30 text-dynasty-gold hover:bg-dynasty-gold/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 概览标签 */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* 文化成就 */}
            {dynasty.culture && (
              <div className="card-ancient">
                <h3 className="text-xl font-bold text-dynasty-gold mb-4">文化成就</h3>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-dynasty-paper/50 mb-2">主要成就</p>
                    <div className="flex flex-wrap gap-2">
                      {dynasty.culture.achievements.map((item, i) => (
                        <span key={i} className="px-3 py-1 rounded bg-dynasty-gold/10 text-dynasty-paper text-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-dynasty-paper/50 mb-2">宗教信仰</p>
                    <p className="text-dynasty-paper/70">{dynasty.culture.religion}</p>
                  </div>
                  <div>
                    <p className="text-sm text-dynasty-paper/50 mb-2">社会制度</p>
                    <p className="text-dynasty-paper/70">{dynasty.culture.society}</p>
                  </div>
                </div>
              </div>
            )}

            {/* 缺失信息 */}
            {dynasty.missingInfo && dynasty.missingInfo.length > 0 && (
              <div className="card-ancient">
                <h3 className="text-xl font-bold text-dynasty-gold mb-4">需要补充的领域</h3>
                <div className="flex flex-wrap gap-3">
                  {dynasty.missingInfo.map((info, index) => (
                    <span 
                      key={index}
                      className="px-4 py-2 rounded-lg bg-dynasty-red/10 text-dynasty-red text-sm cursor-pointer hover:bg-dynasty-red/20"
                      onClick={() => setActiveTab('contribute')}
                    >
                      {info}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* 帝王标签 */}
        {activeTab === 'emperors' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dynasty.emperors?.map(emperor => (
              <div 
                key={emperor.id}
                className="card-ancient cursor-pointer hover:border-dynasty-gold/50 transition-colors"
                onClick={() => setSelectedEmperor(emperor)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-dynasty-gold/20 flex items-center justify-center text-2xl">
                    👑
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-dynasty-gold">{emperor.name}</h4>
                    <p className="text-sm text-dynasty-paper/50">{emperor.title}</p>
                    <p className="text-sm text-dynasty-paper/50">{emperor.reign}</p>
                  </div>
                </div>
                <p className="text-dynasty-paper/70 text-sm mt-4 line-clamp-3">
                  {emperor.biography}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {emperor.achievements?.slice(0, 2).map((a, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded bg-dynasty-gold/10 text-dynasty-paper/70">
                      {a.title}
                    </span>
                  ))}
                  {emperor.achievements?.length > 2 && (
                    <span className="text-xs text-dynasty-paper/50">+{emperor.achievements.length - 2}</span>
                  )}
                </div>
              </div>
            ))}
            {(!dynasty.emperors || dynasty.emperors.length === 0) && (
              <div className="col-span-full text-center py-12 text-dynasty-paper/50">
                暂无帝王数据
              </div>
            )}
          </div>
        )}

        {/* 重大事件标签 */}
        {activeTab === 'events' && (
          <div className="space-y-6">
            {verifiedEvents.length > 0 && (
              <>
                <h3 className="text-xl font-bold text-dynasty-gold">已记录的重大事件</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {verifiedEvents.map(event => (
                    <div 
                      key={event.id}
                      className="card-ancient cursor-pointer hover:border-dynasty-gold/50 transition-colors"
                      onClick={() => setSelectedEventDetail(event)}
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <span className="text-xs px-2 py-1 rounded bg-dynasty-jade/20 text-dynasty-jade">
                            {event.category}
                          </span>
                          <h4 className="text-lg font-bold text-dynasty-gold mt-2">{event.title}</h4>
                          <p className="text-sm text-dynasty-paper/50">{event.period}</p>
                        </div>
                        <span className="text-xs px-2 py-1 rounded bg-green-500/20 text-green-400">
                          已验证
                        </span>
                      </div>
                      <p className="text-dynasty-paper/70 text-sm mt-4 line-clamp-3">
                        {event.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </>
            )}
            {pendingEvents.length > 0 && (
              <>
                <h3 className="text-xl font-bold text-dynasty-gold mt-8">待完善的事件</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {pendingEvents.map(event => (
                    <EventCard 
                      key={event.id} 
                      event={event}
                      onContribute={() => setSelectedEvent(event)}
                    />
                  ))}
                </div>
              </>
            )}
            {verifiedEvents.length === 0 && pendingEvents.length === 0 && (
              <div className="text-center py-12 text-dynasty-paper/50">
                暂无事件数据
              </div>
            )}
          </div>
        )}

        {/* 著名人物标签 */}
        {activeTab === 'figures' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dynasty.figures?.map(figure => (
              <div 
                key={figure.id}
                className="card-ancient cursor-pointer hover:border-dynasty-gold/50 transition-colors"
                onClick={() => setSelectedFigure(figure)}
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-full bg-dynasty-jade/20 flex items-center justify-center text-2xl">
                    {figure.category === '思想家' ? '📚' : 
                     figure.category === '军事家' ? '⚔️' : 
                     figure.category === '科学家' ? '🔬' : 
                     figure.category === '文学家' ? '✍️' : '👤'}
                  </div>
                  <div className="flex-1">
                    <h4 className="text-lg font-bold text-dynasty-gold">{figure.name}</h4>
                    <p className="text-sm text-dynasty-paper/50">{figure.title}</p>
                    <p className="text-sm text-dynasty-paper/50">{figure.period}</p>
                  </div>
                </div>
                <p className="text-dynasty-paper/70 text-sm mt-4 line-clamp-3">
                  {figure.biography}
                </p>
                {figure.quotes && figure.quotes.length > 0 && (
                  <p className="text-dynasty-gold/70 text-sm mt-3 italic">
                    "{figure.quotes[0]}"
                  </p>
                )}
                {figure.status === 'pending' && (
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs px-2 py-1 rounded bg-dynasty-red/20 text-dynasty-red">
                      待完善
                    </span>
                    <span className="text-xs text-dynasty-gold">
                      奖励 {figure.reward} 史记币
                    </span>
                  </div>
                )}
              </div>
            ))}
            {(!dynasty.figures || dynasty.figures.length === 0) && (
              <div className="col-span-full text-center py-12 text-dynasty-paper/50">
                暂无人物数据
              </div>
            )}
          </div>
        )}

        {/* 待补充标签 */}
        {activeTab === 'contribute' && (
          <div className="space-y-6">
            <div className="card-ancient">
              <h3 className="text-xl font-bold text-dynasty-gold mb-4">参与贡献</h3>
              <p className="text-dynasty-paper/70 mb-4">
                帮助完善{dynasty.name}的历史记录，获得史记币奖励和历史碎片NFT！
              </p>
              <div className="flex flex-wrap gap-3">
                {dynasty.missingInfo?.map((info, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 rounded-lg bg-dynasty-gold/10 text-dynasty-paper/70 text-sm"
                  >
                    {info}
                  </span>
                ))}
              </div>
            </div>

            {pendingEvents.length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-dynasty-gold mb-4">待补充事件</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {pendingEvents.map(event => (
                    <EventCard 
                      key={event.id} 
                      event={event}
                      onContribute={() => setSelectedEvent(event)}
                    />
                  ))}
                </div>
              </div>
            )}

            {dynasty.figures?.filter(f => f.status === 'pending').length > 0 && (
              <div>
                <h3 className="text-xl font-bold text-dynasty-gold mb-4">待完善人物</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  {dynasty.figures.filter(f => f.status === 'pending').map(figure => (
                    <div key={figure.id} className="card-ancient">
                      <h4 className="text-lg font-bold text-dynasty-gold">{figure.name}</h4>
                      <p className="text-sm text-dynasty-paper/50">{figure.title}</p>
                      <p className="text-dynasty-paper/70 text-sm mt-2">{figure.biography}</p>
                      <div className="mt-4">
                        <p className="text-xs text-dynasty-paper/50 mb-2">需要补充：</p>
                        <div className="flex flex-wrap gap-2">
                          {figure.missingInfo?.map((info, i) => (
                            <span key={i} className="text-xs px-2 py-1 rounded bg-dynasty-red/10 text-dynasty-red">
                              {info}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="mt-4 flex justify-between items-center">
                        <span className="text-dynasty-gold text-sm">奖励 {figure.reward} 史记币</span>
                        <button 
                          className="btn-dynasty text-sm"
                          onClick={() => setSelectedEvent({ 
                            id: figure.id, 
                            title: figure.name, 
                            dynasty: id,
                            description: `完善${figure.name}的相关资料`,
                            hints: figure.missingInfo,
                            reward: figure.reward
                          })}
                        >
                          贡献内容
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {pendingEvents.length === 0 && !dynasty.figures?.some(f => f.status === 'pending') && (
              <div className="text-center py-12 text-dynasty-paper/50">
                该朝代暂无待补充内容，感谢所有贡献者的努力！
              </div>
            )}
          </div>
        )}
      </div>

      {/* 帝王详情弹窗 */}
      {selectedEmperor && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="card-ancient max-w-2xl max-h-[90vh] overflow-y-auto w-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-dynasty-gold">{selectedEmperor.name}</h2>
                <p className="text-dynasty-paper/50">{selectedEmperor.title} · {selectedEmperor.reign}</p>
              </div>
              <button 
                onClick={() => setSelectedEmperor(null)}
                className="text-dynasty-paper/50 hover:text-dynasty-paper text-2xl"
              >
                ×
              </button>
            </div>
            
            {selectedEmperor.birthDeath && (
              <p className="text-sm text-dynasty-paper/50 mb-4">
                {selectedEmperor.birthDeath}
                {selectedEmperor.birthplace && ` · 出生于${selectedEmperor.birthplace}`}
              </p>
            )}

            <div className="space-y-6">
              <div>
                <h4 className="text-dynasty-gold font-bold mb-2">生平简介</h4>
                <p className="text-dynasty-paper/70 leading-relaxed">{selectedEmperor.biography}</p>
              </div>

              {selectedEmperor.achievements && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">主要功绩</h4>
                  <div className="space-y-3">
                    {selectedEmperor.achievements.map((a, i) => (
                      <div key={i} className="bg-dynasty-ink/50 rounded-lg p-3">
                        <p className="text-dynasty-gold text-sm font-medium">{a.title}</p>
                        <p className="text-dynasty-paper/70 text-sm mt-1">{a.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedEmperor.quotes && selectedEmperor.quotes.length > 0 && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">名言</h4>
                  <div className="space-y-2">
                    {selectedEmperor.quotes.map((q, i) => (
                      <p key={i} className="text-dynasty-paper/70 italic">"{q}"</p>
                    ))}
                  </div>
                </div>
              )}

              {selectedEmperor.evaluation && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">历史评价</h4>
                  <p className="text-dynasty-paper/70">{selectedEmperor.evaluation}</p>
                </div>
              )}

              {selectedEmperor.relatedFigures && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">相关人物</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEmperor.relatedFigures.map((f, i) => (
                      <span key={i} className="px-3 py-1 rounded bg-dynasty-gold/10 text-dynasty-paper/70 text-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 人物详情弹窗 */}
      {selectedFigure && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="card-ancient max-w-2xl max-h-[90vh] overflow-y-auto w-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-dynasty-gold">{selectedFigure.name}</h2>
                <p className="text-dynasty-paper/50">{selectedFigure.title} · {selectedFigure.period}</p>
              </div>
              <button 
                onClick={() => setSelectedFigure(null)}
                className="text-dynasty-paper/50 hover:text-dynasty-paper text-2xl"
              >
                ×
              </button>
            </div>
            
            <span className="text-xs px-2 py-1 rounded bg-dynasty-jade/20 text-dynasty-jade">
              {selectedFigure.category}
            </span>

            <div className="space-y-6 mt-4">
              <div>
                <h4 className="text-dynasty-gold font-bold mb-2">生平简介</h4>
                <p className="text-dynasty-paper/70 leading-relaxed">{selectedFigure.biography}</p>
              </div>

              {selectedFigure.achievements && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">主要成就</h4>
                  <div className="space-y-3">
                    {selectedFigure.achievements.map((a, i) => (
                      <div key={i} className="bg-dynasty-ink/50 rounded-lg p-3">
                        <p className="text-dynasty-gold text-sm font-medium">{a.title}</p>
                        <p className="text-dynasty-paper/70 text-sm mt-1">{a.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedFigure.quotes && selectedFigure.quotes.length > 0 && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">名言</h4>
                  <div className="space-y-2">
                    {selectedFigure.quotes.map((q, i) => (
                      <p key={i} className="text-dynasty-paper/70 italic">"{q}"</p>
                    ))}
                  </div>
                </div>
              )}

              {selectedFigure.influence && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">历史影响</h4>
                  <p className="text-dynasty-paper/70">{selectedFigure.influence}</p>
                </div>
              )}

              {selectedFigure.relatedFigures && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">相关人物</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedFigure.relatedFigures.map((f, i) => (
                      <span key={i} className="px-3 py-1 rounded bg-dynasty-gold/10 text-dynasty-paper/70 text-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* 事件详情弹窗 */}
      {selectedEventDetail && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="card-ancient max-w-2xl max-h-[90vh] overflow-y-auto w-full">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs px-2 py-1 rounded bg-dynasty-jade/20 text-dynasty-jade">
                  {selectedEventDetail.category}
                </span>
                <h2 className="text-2xl font-bold text-dynasty-gold mt-2">{selectedEventDetail.title}</h2>
                <p className="text-dynasty-paper/50">{selectedEventDetail.period}</p>
              </div>
              <button 
                onClick={() => setSelectedEventDetail(null)}
                className="text-dynasty-paper/50 hover:text-dynasty-paper text-2xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h4 className="text-dynasty-gold font-bold mb-2">事件概述</h4>
                <p className="text-dynasty-paper/70 leading-relaxed">{selectedEventDetail.summary}</p>
              </div>

              {selectedEventDetail.background && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">历史背景</h4>
                  <p className="text-dynasty-paper/70">{selectedEventDetail.background}</p>
                </div>
              )}

              {selectedEventDetail.process && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">事件经过</h4>
                  <ol className="space-y-2">
                    {selectedEventDetail.process.map((step, i) => (
                      <li key={i} className="flex gap-3 text-dynasty-paper/70">
                        <span className="text-dynasty-gold font-bold">{i + 1}.</span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {selectedEventDetail.results && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">事件结果</h4>
                  <ul className="space-y-1">
                    {selectedEventDetail.results.map((r, i) => (
                      <li key={i} className="text-dynasty-paper/70 flex gap-2">
                        <span className="text-dynasty-gold">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {selectedEventDetail.significance && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">历史意义</h4>
                  <p className="text-dynasty-paper/70">{selectedEventDetail.significance}</p>
                </div>
              )}

              {selectedEventDetail.relatedFigures && (
                <div>
                  <h4 className="text-dynasty-gold font-bold mb-2">相关人物</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedEventDetail.relatedFigures.map((f, i) => (
                      <span key={i} className="px-3 py-1 rounded bg-dynasty-gold/10 text-dynasty-paper/70 text-sm">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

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
