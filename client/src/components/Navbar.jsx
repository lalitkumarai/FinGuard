import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sun, Moon, Activity, Zap } from 'lucide-react';

const Navbar = ({ darkMode, onToggle }) => {
  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: darkMode
          ? 'rgba(15, 23, 42, 0.85)'
          : 'rgba(248, 250, 252, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${darkMode ? 'rgba(99,102,241,0.15)' : 'rgba(99,102,241,0.12)'}`,
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #6366f1, #4f46e5)' }}
            >
              <Shield size={18} className="text-white" />
            </div>
            {/* Live pulse */}
            <span className="absolute -top-1 -right-1 w-3 h-3">
              <span className="ping-slow absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500" />
            </span>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold gradient-text tracking-tight">FinGuard</span>
              <span
                className="text-xs font-bold px-1.5 py-0.5 rounded-md"
                style={{
                  background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.2))',
                  color: '#818cf8',
                  border: '1px solid rgba(99,102,241,0.3)',
                }}
              >
                AI
              </span>
            </div>
            <div className="text-xs" style={{ color: 'var(--text-secondary)', marginTop: '-2px' }}>
              Autonomous Fraud Intelligence
            </div>
          </div>
        </div>

        {/* Center — Status Badges */}
        <div className="hidden md:flex items-center gap-3">
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.25)',
            }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-medium text-emerald-400">System Online</span>
          </div>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.25)',
            }}
          >
            <Activity size={11} className="text-indigo-400" />
            <span className="text-xs font-medium text-indigo-400">5 Agents Active</span>
          </div>
          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{
              background: 'rgba(6, 182, 212, 0.1)',
              border: '1px solid rgba(6, 182, 212, 0.25)',
            }}
          >
            <Zap size={11} className="text-cyan-400" />
            <span className="text-xs font-medium text-cyan-400">Real-time Analysis</span>
          </div>
        </div>

        {/* Right — Theme Toggle */}
        <button
          id="theme-toggle"
          onClick={onToggle}
          aria-label="Toggle dark/light mode"
          className="relative w-12 h-6 rounded-full transition-all duration-300 focus:outline-none"
          style={{
            background: darkMode
              ? 'linear-gradient(135deg, #6366f1, #4f46e5)'
              : 'linear-gradient(135deg, #f59e0b, #fbbf24)',
          }}
        >
          <motion.div
            className="absolute top-0.5 w-5 h-5 rounded-full bg-white flex items-center justify-center shadow-lg"
            animate={{ left: darkMode ? '2px' : '22px' }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {darkMode
              ? <Moon size={10} className="text-indigo-600" />
              : <Sun size={10} className="text-amber-500" />
            }
          </motion.div>
        </button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
