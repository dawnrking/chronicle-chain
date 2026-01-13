import { Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Dynasties from './pages/Dynasties';
import DynastyDetail from './pages/DynastyDetail';
import Contribute from './pages/Contribute';
import Collection from './pages/Collection';
import Leaderboard from './pages/Leaderboard';

export default function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dynasties" element={<Dynasties />} />
          <Route path="/dynasties/:id" element={<DynastyDetail />} />
          <Route path="/contribute" element={<Contribute />} />
          <Route path="/collection" element={<Collection />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
        </Routes>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-dynasty-gold/20 py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p className="text-dynasty-paper/40 text-sm">
            华夏史记链 © 2024 - 用区块链铭刻历史
          </p>
          <p className="text-dynasty-paper/30 text-xs mt-2">
            Powered by Web3 & AI
          </p>
        </div>
      </footer>
    </div>
  );
}
