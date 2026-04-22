import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

const ACTION = {
  ALLOW:  { Icon: ShieldCheck, color: '#34D399', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.22)',  label: 'ALLOWED'  },
  VERIFY: { Icon: ShieldAlert, color: '#FCD34D', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.22)',  label: 'VERIFY'   },
  BLOCK:  { Icon: ShieldX,     color: '#F87171', bg: 'rgba(239,68,68,0.09)',   border: 'rgba(239,68,68,0.25)',   label: 'BLOCKED', neon: true },
};

export default function AlertsPanel({ result, stats }) {
  const action = result?.summary?.action;
  const cfg    = action ? ACTION[action] : null;
  const Alert  = cfg?.Icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
      className="card card-gradient-border flex flex-col"
      style={{ padding: '22px', minHeight: 300 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.2)' }}
          >
            <Bell size={14} style={{ color: '#818CF8' }} strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Alerts Panel</h3>
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Session summary</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-xs font-semibold" style={{ color: '#34D399' }}>Live</span>
        </div>
      </div>

      {/* Counters */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Approved', count: stats.allow,  color: '#34D399' },
          { label: 'Verify',   count: stats.verify, color: '#FCD34D' },
          { label: 'Blocked',  count: stats.block,  color: '#F87171' },
        ].map(s => (
          <div
            key={s.label}
            className="rounded-xl p-3 text-center"
            style={{ background: `${s.color}09`, border: `1px solid ${s.color}20` }}
          >
            <motion.div
              key={s.count}
              initial={{ scale: 1.3, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 400 }}
              className="text-2xl font-black"
              style={{ color: s.color, lineHeight: 1 }}
            >
              {s.count}
            </motion.div>
            <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Latest alert */}
      <div className="flex-1 flex flex-col">
        <AnimatePresence mode="wait">
          {cfg ? (
            <motion.div
              key={result.transactionId}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
              className="flex-1 rounded-xl p-4 relative overflow-hidden"
              style={{
                background: cfg.bg,
                border: `1px solid ${cfg.border}`,
                animation: cfg.neon ? 'neonPulse 2.2s ease-in-out infinite' : 'none',
              }}
            >
              {/* Neon pulsing overlay for BLOCK */}
              {cfg.neon && (
                <motion.div
                  className="absolute inset-0 rounded-xl pointer-events-none"
                  animate={{ opacity: [0.4, 0.8, 0.4] }}
                  transition={{ duration: 2.2, repeat: Infinity }}
                  style={{ background: 'radial-gradient(ellipse at 50% 0%, rgba(239,68,68,0.1), transparent 60%)' }}
                />
              )}

              <div className="flex items-start gap-3 relative z-10">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${cfg.color}15`, border: `1px solid ${cfg.color}30` }}
                >
                  {Alert && <Alert size={18} style={{ color: cfg.color }} strokeWidth={2} />}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center flex-wrap gap-2 mb-1.5">
                    <span className="font-black text-sm tracking-wider uppercase" style={{ color: cfg.color }}>
                      {cfg.label}
                    </span>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{ background: `${cfg.color}15`, color: cfg.color, border: `1px solid ${cfg.color}25` }}
                    >
                      {result.summary.riskScore}/100
                    </span>
                    <span
                      className="ml-auto text-xs px-1.5 py-0.5 rounded-full font-semibold"
                      style={{ background: 'rgba(99,102,241,0.1)', color: '#818CF8', border: '1px solid rgba(99,102,241,0.2)' }}
                    >
                      Latest
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {result.summary.actionMessage}
                  </p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.45 }}
              className="flex-1 flex flex-col items-center justify-center rounded-xl gap-3"
              style={{ border: '1px dashed rgba(99,102,241,0.15)', background: 'rgba(99,102,241,0.02)' }}
            >
              <Bell size={26} style={{ color: 'rgba(99,102,241,0.25)' }} strokeWidth={1.5} />
              <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
                No alerts yet
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
