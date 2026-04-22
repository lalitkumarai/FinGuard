import React from 'react';
import { motion } from 'framer-motion';
import { Activity, ShieldCheck, AlertTriangle, TrendingUp } from 'lucide-react';

const CARDS = [
  {
    key: 'total',
    label: 'Total Analyzed',
    icon: Activity,
    color: '#818CF8',
    glow: 'rgba(99,102,241,0.18)',
    gradient: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.05))',
  },
  {
    key: 'allow',
    label: 'Approved',
    icon: ShieldCheck,
    color: '#34D399',
    glow: 'rgba(16,185,129,0.18)',
    gradient: 'linear-gradient(135deg, rgba(16,185,129,0.12), rgba(6,182,212,0.04))',
  },
  {
    key: 'verify',
    label: 'Verification',
    icon: AlertTriangle,
    color: '#FCD34D',
    glow: 'rgba(245,158,11,0.18)',
    gradient: 'linear-gradient(135deg, rgba(245,158,11,0.12), rgba(249,115,22,0.04))',
  },
  {
    key: 'block',
    label: 'Blocked',
    icon: TrendingUp,
    color: '#F87171',
    glow: 'rgba(239,68,68,0.18)',
    gradient: 'linear-gradient(135deg, rgba(239,68,68,0.12), rgba(245,158,11,0.04))',
  },
];

export default function StatsCards({ stats }) {
  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
      {CARDS.map((card, i) => {
        const Icon = card.icon;
        const val = stats[card.key] ?? 0;
        const pct = card.key === 'block' && stats.total > 0
          ? `${Math.round((val / stats.total) * 100)}% threat rate`
          : card.key === 'allow' && stats.total > 0
            ? `${Math.round((val / stats.total) * 100)}% pass rate`
            : null;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
            whileHover={{ y: -3, transition: { duration: 0.2 } }}
            className="card card-gradient-border card-interactive"
            style={{ padding: '18px 20px' }}
          >
            {/* Glow blob */}
            <div
              className="absolute -top-6 -right-6 w-24 h-24 rounded-full blur-2xl pointer-events-none"
              style={{ background: card.glow }}
            />

            <div className="relative z-10">
              {/* Icon + gradient bg */}
              <div className="flex items-center justify-between mb-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: card.gradient, border: `1px solid ${card.color}20` }}
                >
                  <Icon size={18} style={{ color: card.color }} strokeWidth={1.8} />
                </div>

                {/* Trend dot */}
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: card.color,
                    boxShadow: `0 0 8px ${card.color}`,
                    opacity: val > 0 ? 1 : 0.3,
                  }}
                />
              </div>

              {/* Value */}
              <motion.div
                key={val}
                initial={{ scale: 1.1, opacity: 0.6 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                className="stat-number mb-0.5"
                style={{ color: val > 0 ? card.color : 'var(--text-muted)' }}
              >
                {val}
              </motion.div>

              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                {card.label}
              </div>

              {pct && val > 0 && (
                <div className="text-xs mt-1 font-medium" style={{ color: card.color, opacity: 0.8 }}>
                  {pct}
                </div>
              )}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
