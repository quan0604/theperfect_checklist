import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import Checklist from '../components/ChecklistViewer/ChecklistViewer';
import TradeCalculator from '../components/TradeForm/TradeCalculator';
import RecentTrades from '../components/TradeJournal/RecentTrades';
import AnalyticsDashboard from '../components/Analytics/AnalyticsDashboard';
import AuthPage from '../components/Auth/AuthPage';
import { useChecklistStore } from '../stores/useChecklistStore';
import { useAuthStore } from '../stores/useAuthStore';
import { Tab } from '../lib/types';
import { Loader2 } from 'lucide-react';

const Home: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Checklist);
  const { items, toggleItem } = useChecklistStore();
  const { user, loading, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, [initialize]);

  const toggleChecklistItem = (id: string) => {
    toggleItem(id);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cosmic-bg flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-violet-500 animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-cosmic-bg text-gray-200 selection:bg-violet-500/30">
      {/* Background Ambient Glow */}
      <div className="fixed top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>

      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container mx-auto px-4 py-8 relative z-10">
        {activeTab === Tab.Analytics ? (
          <AnalyticsDashboard />
        ) : (
          <div className="grid grid-cols-12 gap-6">
            {/* Main Left: Checklist (60% width on large screens) */}
            <div className="col-span-12 lg:col-span-8 xl:col-span-8 min-h-[500px]">
              {activeTab === Tab.Checklist && <Checklist items={items} toggleItem={toggleChecklistItem} />}
              {/* Note: Journal Tab Logic could go here later or share RecentTrades view */}
            </div>

            {/* Side Right: Calculator (40% width on large screens) */}
            <div className="col-span-12 lg:col-span-4 xl:col-span-4 min-h-[500px]">
              <TradeCalculator />
            </div>

            {/* Bottom Section: Recent Trades */}
            <div className="col-span-12">
              <RecentTrades />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;