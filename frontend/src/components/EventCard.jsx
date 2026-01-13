export default function EventCard({ event, onContribute }) {
  const difficultyColors = {
    easy: 'bg-green-500/20 text-green-400',
    medium: 'bg-yellow-500/20 text-yellow-400',
    hard: 'bg-red-500/20 text-red-400'
  };

  const difficultyLabels = {
    easy: '简单',
    medium: '中等',
    hard: '困难'
  };

  return (
    <div className="card-ancient">
      <div className="flex justify-between items-start mb-3">
        <h4 className="text-lg font-semibold text-dynasty-paper">{event.title}</h4>
        <span className={`px-2 py-1 rounded text-xs ${difficultyColors[event.difficulty]}`}>
          {difficultyLabels[event.difficulty]}
        </span>
      </div>

      <p className="text-dynasty-paper/60 text-sm mb-4">{event.description}</p>

      {/* 提示 */}
      {event.hints && event.hints.length > 0 && (
        <div className="mb-4">
          <p className="text-xs text-dynasty-gold mb-2">💡 提示：</p>
          <div className="flex flex-wrap gap-2">
            {event.hints.map((hint, index) => (
              <span 
                key={index}
                className="px-2 py-1 bg-dynasty-gold/10 rounded text-xs text-dynasty-paper/70"
              >
                {hint}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* 奖励和操作 */}
      <div className="flex justify-between items-center mt-4 pt-4 border-t border-dynasty-gold/20">
        <div className="flex items-center gap-2">
          <span className="text-dynasty-gold">🪙</span>
          <span className="text-dynasty-gold font-bold">{event.reward} SJB</span>
        </div>
        <button 
          onClick={() => onContribute(event)}
          className="btn-dynasty text-sm py-2"
        >
          补充内容
        </button>
      </div>
    </div>
  );
}
