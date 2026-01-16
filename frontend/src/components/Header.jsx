import { Link, useLocation } from 'react-router-dom';
import { useWallet } from '../contexts/WalletContext';

export default function Header() {
  const { account, isConnecting, connect, disconnect, formatAddress, isConnected } = useWallet();
  const location = useLocation();

  const navItems = [
    { path: '/', label: '首页' },
    { path: '/dynasties', label: '朝代' },
    { path: '/contribute', label: '贡献' },
    { path: '/collection', label: '收藏' },
    { path: '/leaderboard', label: '排行榜' }
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-dynasty-ink/80 border-b border-dynasty-gold/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-dynasty-gold to-dynasty-bronze flex items-center justify-center">
              <span className="text-dynasty-ink text-xl font-bold">史</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-dynasty-gold to-dynasty-bronze bg-clip-text text-transparent">
              华夏史记链
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-colors hover:text-dynasty-gold ${
                  location.pathname === item.path 
                    ? 'text-dynasty-gold' 
                    : 'text-dynasty-paper/70'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Wallet */}
          <div className="flex items-center gap-4">
            {isConnected ? (
              <div className="flex items-center gap-3">
                <div className="hidden sm:flex flex-col items-end">
                  <span className="text-xs text-dynasty-paper/50">已连接</span>
                  <span className="text-sm text-dynasty-gold font-mono">
                    {formatAddress(account)}
                  </span>
                </div>
                <button
                  onClick={disconnect}
                  className="px-4 py-2 rounded-lg border border-dynasty-gold/30 text-dynasty-gold text-sm hover:bg-dynasty-gold/10 transition-colors"
                >
                  断开
                </button>
              </div>
            ) : (
              <button
                onClick={connect}
                disabled={isConnecting}
                className="btn-dynasty text-sm"
              >
                {isConnecting ? '连接中...' : '连接钱包'}
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
