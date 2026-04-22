import React from 'react';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Activity, BarChart3, ShieldCheck,
  Bell, Settings, HelpCircle, ChevronLeft, ChevronRight,
  Zap, TrendingUp,
} from 'lucide-react';

const NAV = [
  { id: 'dashboard',    label: 'Dashboard',    icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions',  icon: Activity,       badge: null },
  { id: 'analytics',   label: 'Analytics',     icon: BarChart3 },
  { id: 'security',    label: 'Security',      icon: ShieldCheck,    badge: '3'  },
  { id: 'alerts',      label: 'Alerts',        icon: Bell,           badge: '12' },
];

const BOTTOM = [
  { id: 'settings', label: 'Settings', icon: Settings  },
  { id: 'help',     label: 'Help',     icon: HelpCircle },
];

function NavItem({ item, active, mini, onClick }) {
  const Icon = item.icon;
  return (
    <motion.button
      onClick={() => onClick(item.id)}
      title={mini ? item.label : undefined}
      whileHover={{ x: mini ? 0 : 2 }}
      whileTap={{ scale: 0.97 }}
      className={`nav-link w-full text-left ${active ? 'active' : ''}`}
      style={{
        justifyContent: mini ? 'center' : 'flex-start',
        padding: mini ? '10px' : '9px 12px',
      }}
    >
      <span className="nav-icon-wrap" style={{ marginRight: mini ? 0 : 0 }}>
        <Icon size={16} strokeWidth={active ? 2.2 : 1.8} />
      </span>

      {!mini && (
        <>
          <span className="flex-1 truncate text-sm">{item.label}</span>
          {item.badge && (
            <span
              className="text-xs font-bold px-1.5 py-0.5 rounded-full flex-shrink-0"
              style={{ background: 'rgba(239,68,68,0.15)', color: '#F87171', border: '1px solid rgba(239,68,68,0.25)' }}
            >
              {item.badge}
            </span>
          )}
        </>
      )}
    </motion.button>
  );
}

export default function Sidebar({ mini, onToggle, activePage, onNavigate }) {
  return (
    <aside className={`sidebar${mini ? ' mini' : ''}`}>
      {/* Logo */}
      <div
        style={{ height: 'var(--topbar-height)', borderBottom: '1px solid var(--border-subtle)' }}
        className="flex items-center px-4 gap-3 flex-shrink-0"
      >
        <div
          className="relative flex-shrink-0 w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)',
            boxShadow: '0 0 20px rgba(99,102,241,0.4)',
          }}
        >
          <ShieldCheck size={15} className="text-white" />
          <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2"
            style={{ borderColor: '#0B1120', animation: 'pulse 2s infinite' }} />
        </div>

        {!mini && (
          <motion.div
            initial={false}
            animate={{ opacity: 1 }}
            className="overflow-hidden"
          >
            <div className="font-bold text-sm leading-tight" style={{ color: '#F1F5F9' }}>
              FinGuard <span style={{ color: '#818CF8' }}>AI</span>
            </div>
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Fraud Intelligence
            </div>
          </motion.div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 space-y-0.5">
        {!mini && <div className="section-label mb-2 px-1">Main</div>}
        {mini && <div className="my-2" />}

        {NAV.map(item => (
          <NavItem
            key={item.id}
            item={item}
            active={activePage === item.id}
            mini={mini}
            onClick={onNavigate}
          />
        ))}

        <div className="my-3" style={{ borderTop: '1px solid var(--border-subtle)' }} />
        {!mini && <div className="section-label mb-2 px-1">System</div>}

        {BOTTOM.map(item => (
          <NavItem
            key={item.id}
            item={item}
            active={activePage === item.id}
            mini={mini}
            onClick={onNavigate}
          />
        ))}
      </nav>

      {/* Pro badge */}
      {!mini && (
        <div className="px-3 pb-5 flex-shrink-0">
          <div
            className="rounded-xl p-3 text-center"
            style={{ background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)' }}
          >
            <div className="flex items-center justify-center gap-1.5 mb-1">
              <Zap size={13} style={{ color: '#818CF8' }} />
              <span className="text-xs font-bold" style={{ color: '#C7D2FE' }}>FinGuard Pro</span>
            </div>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>5 AI Agents Active</p>
            <div className="mt-2 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{ background: '#10B981', opacity: 0.7 + i * 0.06 }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Collapse toggle */}
      <button
        onClick={onToggle}
        className="absolute flex items-center justify-center w-6 h-6 rounded-full"
        style={{
          top: 22,
          right: -12,
          background: 'linear-gradient(135deg, #6366F1, #4F46E5)',
          border: '2px solid #0B1120',
          color: 'white',
          cursor: 'pointer',
          boxShadow: '0 0 12px rgba(99,102,241,0.35)',
          zIndex: 201,
        }}
        aria-label="Toggle sidebar"
      >
        {mini ? <ChevronRight size={11} /> : <ChevronLeft size={11} />}
      </button>
    </aside>
  );
}
