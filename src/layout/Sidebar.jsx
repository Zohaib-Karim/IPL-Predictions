import { motion } from 'framer-motion';
import { BarChart3, Blend, Brain, Home, MoonStar, Sun, Trophy } from 'lucide-react';

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: Home },
  { key: 'predictor', label: 'Match Predictor', icon: Brain },
  { key: 'team', label: 'Team Dashboard', icon: Trophy },
  { key: 'h2h', label: 'Head to Head', icon: Blend },
  { key: 'season', label: 'Season Analysis', icon: BarChart3 },
];

export default function Sidebar({ activeTab, setActiveTab, collapsed, setCollapsed, darkMode, setDarkMode }) {
  return (
    <motion.aside
      animate={{ width: collapsed ? 92 : 268 }}
      className="glass fixed left-4 top-4 z-40 flex h-[calc(100vh-2rem)] flex-col rounded-3xl p-4"
    >
      <button
        onClick={() => setCollapsed((s) => !s)}
        className="mb-6 rounded-2xl border border-white/30 bg-white/50 px-3 py-2 text-left text-sm font-medium dark:border-white/10 dark:bg-white/5"
      >
        {collapsed ? 'Expand' : 'Collapse'}
      </button>

      <div className="space-y-1.5">
        {tabs.map(({ key, label, icon: Icon }) => (
          <motion.button
            key={key}
            onClick={() => setActiveTab(key)}
            whileHover={{ x: 3 }}
            whileTap={{ scale: 0.98 }}
            className={`relative flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm transition ${
              activeTab === key
                ? 'bg-accent-500 text-white shadow-lg'
                : 'text-slate-600 hover:bg-white/60 dark:text-slate-200 dark:hover:bg-white/10'
            }`}
            title={label}
          >
            <Icon className="h-4 w-4" />
            {!collapsed && <span>{label}</span>}
          </motion.button>
        ))}
      </div>

      <div className="mt-auto">
        <button
          onClick={() => setDarkMode((d) => !d)}
          className="flex w-full items-center gap-3 rounded-2xl border border-white/30 bg-white/60 px-3 py-2.5 text-sm dark:border-white/10 dark:bg-white/5"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <MoonStar className="h-4 w-4" />}
          {!collapsed && <span>{darkMode ? 'Light mode' : 'Dark mode'}</span>}
        </button>
      </div>
    </motion.aside>
  );
}
