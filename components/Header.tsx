import React from 'react';
import { Bell, Settings, Hexagon, User } from 'lucide-react';
import { Tab } from '../lib/types';

interface HeaderProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 backdrop-blur-md bg-cosmic-bg/60 border-b border-cosmic-border">
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-violet-600 to-indigo-600 shadow-[0_0_15px_rgba(124,58,237,0.5)]">
          <Hexagon className="w-6 h-6 text-white fill-white/20" />
        </div>
        <span className="text-xl font-bold tracking-tight text-white">
          The Perfect Trade
        </span>
      </div>

      {/* Navigation Pills */}
      <nav className="hidden md:flex items-center p-1 rounded-full bg-white/5 border border-white/10">
        {Object.values(Tab).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeTab === tab
                ? 'bg-violet-600/20 text-violet-200 shadow-[0_0_15px_rgba(124,58,237,0.3)] ring-1 ring-violet-500/50'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* User Actions */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 pr-4 border-r border-white/10">
          <button className="p-2 text-gray-400 rounded-full hover:bg-white/5 hover:text-white transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-400 rounded-full hover:bg-white/5 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center gap-3 pl-2 cursor-pointer group">
          <div className="flex flex-col items-end hidden sm:flex">
            <span className="text-sm font-semibold text-white group-hover:text-violet-300 transition-colors">Naimur Rahman</span>
            <span className="text-xs text-gray-500">naimur@trade.com</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-gray-700 to-gray-600 p-[1px] ring-2 ring-transparent group-hover:ring-violet-500/50 transition-all">
            <div className="w-full h-full rounded-full bg-black/40 flex items-center justify-center overflow-hidden">
              <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;