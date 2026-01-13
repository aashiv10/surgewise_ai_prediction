
import React from 'react';

interface HeaderProps {
  currentView: 'dashboard' | 'predictor' | 'insights';
  onViewChange: (view: 'dashboard' | 'predictor' | 'insights') => void;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, onLogout }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-pie' },
    { id: 'predictor', label: 'Predictor', icon: 'fa-bolt' },
    { id: 'insights', label: 'Zone Insights', icon: 'fa-map-location-dot' },
  ] as const;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => onViewChange('dashboard')}
        >
          <div className="bg-indigo-600 p-2 rounded-lg group-hover:scale-110 transition-transform">
            <i className="fas fa-bolt text-white text-xl"></i>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
            SurgeWise AI
          </span>
        </div>
        
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`px-4 py-2 rounded-lg transition-all flex items-center gap-2 ${
                currentView === item.id 
                  ? 'bg-indigo-50 text-indigo-600 shadow-sm' 
                  : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-50'
              }`}
            >
              <i className={`fas ${item.icon} text-xs`}`} />
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:flex flex-col items-end">
            <span className="text-[10px] font-bold text-slate-400 uppercase leading-none">System Status</span>
            <span className="text-xs font-semibold text-emerald-500 flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></span>
              Operational
            </span>
          </div>
          <button 
            onClick={onLogout}
            className="bg-slate-900 text-white px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200 active:scale-95"
          >
            Log Out
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
