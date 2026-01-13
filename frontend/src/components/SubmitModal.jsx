import { useState } from 'react';
import { api } from '../services/api';

export default function SubmitModal({ event, userAddress, onClose, onSuccess }) {
  const [content, setContent] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    if (!content.trim()) {
      setError('请输入内容');
      return;
    }

    if (!userAddress) {
      setError('请先连接钱包');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const response = await api.submitContent({
        userAddress,
        eventId: event.id,
        content,
        dynasty: event.dynasty,
        title: event.title
      });

      setResult(response.data);
      if (onSuccess) onSuccess(response.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEnhance = async () => {
    if (!content.trim()) {
      setError('请先输入内容');
      return;
    }

    setIsEnhancing(true);
    setError(null);

    try {
      const response = await api.enhanceContent({
        content,
        dynasty: event.dynasty,
        title: event.title
      });

      setContent(response.data.enhancedContent);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsEnhancing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70">
      <div className="card-ancient w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        {/* 头部 */}
        <div className="flex justify-between items-start mb-6">
          <div>
            <h3 className="text-xl font-bold text-dynasty-gold">{event.title}</h3>
            <p className="text-sm text-dynasty-paper/50 mt-1">{event.description}</p>
          </div>
          <button 
            onClick={onClose}
            className="text-dynasty-paper/50 hover:text-dynasty-paper text-2xl"
          >
            ×
          </button>
        </div>

        {!result ? (
          <>
            {/* 输入区域 */}
            <div className="mb-4">
              <label className="block text-sm text-dynasty-paper/70 mb-2">
                补充历史内容
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="请输入您了解的历史内容..."
                className="w-full h-48 p-4 rounded-lg bg-dynasty-ink border border-dynasty-gold/30 text-dynasty-paper placeholder-dynasty-paper/30 focus:border-dynasty-gold focus:outline-none resize-none"
              />
              <div className="flex justify-between mt-2">
                <span className="text-xs text-dynasty-paper/50">
                  {content.length} 字符
                </span>
                <span className="text-xs text-dynasty-paper/50">
                  建议不少于100字以获得更高评分
                </span>
              </div>
            </div>

            {/* 提示 */}
            {event.hints && (
              <div className="mb-4 p-3 rounded-lg bg-dynasty-gold/10">
                <p className="text-xs text-dynasty-gold mb-2">💡 参考提示：</p>
                <ul className="text-xs text-dynasty-paper/70 space-y-1">
                  {event.hints.map((hint, i) => (
                    <li key={i}>• {hint}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* 错误提示 */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* 操作按钮 */}
            <div className="flex gap-3">
              <button
                onClick={handleEnhance}
                disabled={isEnhancing || isSubmitting}
                className="flex-1 py-3 rounded-lg border border-dynasty-gold/50 text-dynasty-gold hover:bg-dynasty-gold/10 transition-colors disabled:opacity-50"
              >
                {isEnhancing ? '✨ AI完善中...' : '✨ AI辅助完善'}
              </button>
              <button
                onClick={handleSubmit}
                disabled={isSubmitting || isEnhancing}
                className="flex-1 btn-dynasty disabled:opacity-50"
              >
                {isSubmitting ? '提交中...' : '提交贡献'}
              </button>
            </div>
          </>
        ) : (
          /* 结果展示 */
          <div className="space-y-4">
            {/* 审核结果 */}
            <div className={`p-4 rounded-lg ${result.review.approved ? 'bg-dynasty-jade/20' : 'bg-dynasty-red/20'}`}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{result.review.approved ? '✅' : '⏳'}</span>
                <span className={`font-bold ${result.review.approved ? 'text-dynasty-jade' : 'text-dynasty-gold'}`}>
                  {result.review.approved ? '审核通过！' : '待进一步审核'}
                </span>
              </div>
              <p className="text-sm text-dynasty-paper/70">{result.review.feedback}</p>
            </div>

            {/* 评分 */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-dynasty-ink">
                <p className="text-xs text-dynasty-paper/50 mb-1">内容评分</p>
                <p className="text-3xl font-bold text-dynasty-gold">{result.review.score}</p>
              </div>
              <div className="p-4 rounded-lg bg-dynasty-ink">
                <p className="text-xs text-dynasty-paper/50 mb-1">稀有度</p>
                <p className={`text-xl font-bold rarity-${result.review.rarity}`}>
                  {result.review.rarity?.toUpperCase()}
                </p>
              </div>
            </div>

            {/* 奖励 */}
            {result.reward && (
              <div className="p-4 rounded-lg bg-dynasty-gold/10">
                <p className="text-sm text-dynasty-gold mb-2">🎉 获得奖励</p>
                <p className="text-2xl font-bold text-dynasty-gold">
                  +{result.reward.amount} SJB
                </p>
              </div>
            )}

            {/* NFT */}
            {result.nft && (
              <div className="p-4 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="text-sm text-purple-400 mb-2">🎨 获得NFT</p>
                <p className="font-bold text-dynasty-paper">历史碎片 #{result.nft.tokenId}</p>
              </div>
            )}

            {/* 建议 */}
            {result.review.suggestions && result.review.suggestions.length > 0 && (
              <div className="p-4 rounded-lg bg-dynasty-ink">
                <p className="text-xs text-dynasty-paper/50 mb-2">改进建议</p>
                <ul className="text-sm text-dynasty-paper/70 space-y-1">
                  {result.review.suggestions.map((s, i) => (
                    <li key={i}>• {s}</li>
                  ))}
                </ul>
              </div>
            )}

            <button
              onClick={onClose}
              className="w-full btn-dynasty"
            >
              完成
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
