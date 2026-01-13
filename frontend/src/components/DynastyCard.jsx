import { Link } from 'react-router-dom';

export default function DynastyCard({ dynasty }) {
  const completenessColor = dynasty.completeness >= 70 
    ? 'bg-dynasty-jade' 
    : dynasty.completeness >= 40 
      ? 'bg-dynasty-gold' 
      : 'bg-dynasty-red';

  return (
    <Link 
      to={`/dynasties/${dynasty.id}`}
      className="card-ancient group cursor-pointer transform transition-all duration-300 hover:scale-[1.02]"
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-2xl font-bold text-dynasty-gold group-hover:text-dynasty-paper transition-colors">
          {dynasty.name}
        </h3>
        <span className="text-sm text-dynasty-paper/50">{dynasty.period}</span>
      </div>
      
      <p className="text-dynasty-paper/70 text-sm mb-4 line-clamp-2">
        {dynasty.description}
      </p>

      {/* 完成度进度条 */}
      <div className="mt-4">
        <div className="flex justify-between text-xs mb-1">
          <span className="text-dynasty-paper/50">历史完整度</span>
          <span className="text-dynasty-gold">{dynasty.completeness}%</span>
        </div>
        <div className="h-2 bg-dynasty-ink rounded-full overflow-hidden">
          <div 
            className={`h-full ${completenessColor} transition-all duration-500`}
            style={{ width: `${dynasty.completeness}%` }}
          />
        </div>
      </div>

      {/* 悬停提示 */}
      <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs text-dynasty-gold">点击探索 →</span>
      </div>
    </Link>
  );
}
