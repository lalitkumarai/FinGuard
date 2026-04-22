import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Bell, ChevronDown, User, Settings, Shield, LogOut, Sun, Moon } from 'lucide-react';

const NOTIFS = [
  { icon: '🚫', title: 'TXN-A921 BLOCKED — ₹95,000 from Lagos', time: '2m ago', color: '#EF4444' },
  { icon: '⚠️', title: 'TXN-B344 flagged for verification — ₹22,000', time: '18m ago', color: '#F59E0B' },
  { icon: '✅', title: 'TXN-C102 approved — ₹499, Mumbai', time: '1h ago', color: '#10B981' },
  { icon: '🔍', title: 'Behavior anomaly on Account #4821', time: '3h ago', color: '#6366F1' },
];

export default function Topbar({ left }) {
  const [notifOpen, setNotifOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const close = () => { setNotifOpen(false); setProfileOpen(false); };

  return (
    <>
      {/* Backdrop */}
      {(notifOpen || profileOpen) && (
        <div className="fixed inset-0 z-90" onClick={close} />
      )}

      <header
        className="topbar"
        style={{ left }}
      >
        {/* Page title */}
        <div className="flex-1 min-w-0">
          <h1 className="font-bold text-sm truncate" style={{ color: 'var(--text-primary)' }}>
            Fraud Intelligence Dashboard
          </h1>
          <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
            Real-time autonomous monitoring
          </p>
        </div>

        {/* Search */}
        <div className="search-wrap hidden sm:block">
          <Search
            size={13}
            className="absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none"
            style={{ color: 'var(--text-muted)' }}
          />
          <input className="search-input" placeholder="Search transactions…" />
        </div>

        {/* Status pill */}
        <div
          className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full flex-shrink-0"
          style={{
            background: 'rgba(16,185,129,0.08)',
            border: '1px solid rgba(16,185,129,0.2)',
            fontSize: '0.72rem',
            fontWeight: 600,
            color: '#34D399',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </div>

        {/* Notifications */}
        <div className="relative flex-shrink-0">
          <button
            className="btn-icon relative"
            onClick={() => { setNotifOpen(o => !o); setProfileOpen(false); }}
          >
            <Bell size={15} />
            <span className="notif-badge" />
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="card absolute right-0"
                style={{
                  top: 44,
                  width: 320,
                  border: '1px solid rgba(99,102,241,0.2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  zIndex: 200,
                }}
              >
                <div
                  className="flex items-center justify-between px-4 py-3"
                  style={{ borderBottom: '1px solid var(--border-subtle)' }}
                >
                  <span className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
                    Notifications
                  </span>
                  <span className="badge badge-block">4 new</span>
                </div>
                <div className="py-2 max-h-64 overflow-y-auto">
                  {NOTIFS.map((n, i) => (
                    <div
                      key={i}
                      className="flex items-start gap-3 px-4 py-2.5 cursor-pointer transition-colors"
                      style={{ ':hover': { background: 'rgba(255,255,255,0.03)' } }}
                    >
                      <div
                        className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ background: `${n.color}12`, fontSize: '0.85rem' }}
                      >
                        {n.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-medium leading-snug" style={{ color: 'var(--text-primary)' }}>
                          {n.title}
                        </p>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div
                  className="px-4 py-2.5 text-center"
                  style={{ borderTop: '1px solid var(--border-subtle)' }}
                >
                  <button className="text-xs font-medium" style={{ color: '#818CF8' }}>
                    View all notifications →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Profile */}
        <div className="relative flex-shrink-0">
          <button
            onClick={() => { setProfileOpen(o => !o); setNotifOpen(false); }}
            className="flex items-center gap-2.5 rounded-xl px-2.5 py-1.5 transition-all"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid var(--border-subtle)',
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', color: 'white' }}
            >
              FG
            </div>
            <div className="hidden sm:block text-left">
              <div className="text-xs font-semibold leading-tight" style={{ color: 'var(--text-primary)' }}>
                Admin
              </div>
              <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
                Analyst
              </div>
            </div>
            <ChevronDown size={12} style={{ color: 'var(--text-muted)' }} />
          </button>

          <AnimatePresence>
            {profileOpen && (
              <motion.div
                initial={{ opacity: 0, y: 8, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 6, scale: 0.97 }}
                transition={{ duration: 0.16 }}
                className="card absolute right-0"
                style={{
                  top: 44,
                  width: 200,
                  border: '1px solid rgba(99,102,241,0.2)',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
                  zIndex: 200,
                  overflow: 'hidden',
                }}
              >
                <div className="px-4 py-3" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                  <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Admin</div>
                  <div className="text-xs" style={{ color: 'var(--text-muted)' }}>admin@finguard.ai</div>
                </div>
                {[
                  { icon: User, label: 'Profile' },
                  { icon: Shield, label: 'Security' },
                  { icon: Settings, label: 'Settings' },
                ].map(({ icon: Icon, label }) => (
                  <button
                    key={label}
                    className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm transition-colors text-left"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <Icon size={13} />
                    {label}
                  </button>
                ))}
                <div style={{ borderTop: '1px solid var(--border-subtle)' }} />
                <button
                  className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm"
                  style={{ color: '#F87171' }}
                >
                  <LogOut size={13} />
                  Sign Out
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}
