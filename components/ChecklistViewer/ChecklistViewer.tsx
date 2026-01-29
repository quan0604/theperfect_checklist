import React from 'react';
import { ChecklistItem } from '../../lib/types';
import { Brain, Activity, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface ChecklistProps {
  items: ChecklistItem[];
  toggleItem: (id: string) => void;
}

const ChecklistViewer: React.FC<ChecklistProps> = ({ items, toggleItem }) => {
  const categories = ['Psychology', 'Technical', 'Risk'] as const;

  // Calculate Progress
  const completedCount = items.filter(i => i.checked).length;
  const totalCount = items.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'Psychology': return <Brain className="w-4 h-4 text-pink-400" />;
      case 'Technical': return <Activity className="w-4 h-4 text-cyan-400" />;
      case 'Risk': return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
      default: return null;
    }
  };

  return (
    <div className="h-full rounded-[2rem] border border-cosmic-border bg-cosmic-card backdrop-blur-xl p-8 flex flex-col shadow-2xl relative overflow-hidden">

      {/* Header & Progress */}
      <div className="flex items-end justify-between mb-8 relative z-10">
        <div>
          <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Pre-Flight
          </h2>
          <p className="text-xs text-gray-500 font-mono mt-1 tracking-wider uppercase">System Check</p>
        </div>
        <div className="text-right">
          <div className="text-5xl font-bold text-white tracking-tighter">
            {progressPercent}<span className="text-2xl text-violet-500">%</span>
          </div>
        </div>
      </div>

      {/* Cosmic Pillars Progress Visualization */}
      <div className="flex gap-1 h-1.5 w-full mb-8 bg-white/5 rounded-full overflow-hidden">
        {items.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{
              opacity: item.checked ? 1 : 0.2,
              scaleY: 1,
              backgroundColor: item.checked ? '#8b5cf6' : '#ffffff'
            }}
            transition={{ delay: idx * 0.05 }}
            className="flex-1 h-full rounded-full"
          />
        ))}
      </div>

      {/* Checklist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 overflow-y-auto pr-2 custom-scrollbar">
        {categories.map((category, catIdx) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIdx * 0.1 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
              {getIcon(category)}
              <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{category}</span>
            </div>

            <div className="space-y-3">
              {items.filter(i => i.category === category).map((item) => (
                <motion.div
                  key={item.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleItem(item.id)}
                  className={`relative cursor-pointer group p-4 rounded-xl border transition-all duration-300 ${item.checked
                      ? 'bg-violet-500/10 border-violet-500/40 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                      : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                    }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`mt-0.5 w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${item.checked ? 'bg-violet-500 border-violet-500' : 'border-gray-600 group-hover:border-gray-400'
                      }`}>
                      {item.checked && <Check className="w-3 h-3 text-white" />}
                    </div>
                    <span className={`text-sm leading-snug transition-colors ${item.checked ? 'text-white font-medium' : 'text-gray-400 group-hover:text-gray-300'
                      }`}>
                      {item.label}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ChecklistViewer;