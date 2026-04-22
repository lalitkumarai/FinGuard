import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ShieldCheck, ShieldAlert, ShieldX } from 'lucide-react';

const LEVELS = {
  low:      { color: '#34D399', bg: 'rgba(16,185,129,0.08)',  border: 'rgba(16,185,129,0.2)',  glow: 'rgba(16,185,129,0.15)',  gradient: ['#10B981','#06B6D4'], label: 'Low Risk'      },
  medium:   { color: '#FCD34D', bg: 'rgba(245,158,11,0.08)',  border: 'rgba(245,158,11,0.2)',  glow: 'rgba(245,158,11,0.15)',  gradient: ['#F59E0B','#EF4444'], label: 'Medium Risk'   },
  high:     { color: '#F87171', bg: 'rgba(239,68,68,0.09)',   border: 'rgba(239,68,68,0.22)',  glow: 'rgba(239,68,68,0.22)',   gradient: ['#EF4444','#FB923C'], label: 'Critical Risk', neon: true },
};

const getLevel = (score) => score >= 80 ? LEVELS.high : score >= 40 ? LEVELS.medium : LEVELS.low;

function ActionIcon({ action, color, size = 26 }) {
  const p = { size, style: { color }, strokeWidth: 2 };
  if (action === 'BLOCK')  return <ShieldX {...p} />;
  if (action === 'VERIFY') return <ShieldAlert {...p} />;
  if (action === 'ALLOW')  return <ShieldCheck {...p} />;
  return <Shield {...p} />;
}

/* SVG arc gauge */
function Gauge({ score, cfg }) {
  const r       = 64;
  const stroke  = 10;
  const circ    = 2 * Math.PI * r;
  const dash    = circ - (Math.min(score, 100) / 100) * circ;
  const [g1, g2] = cfg.gradient;

  return (
    <svg width="168" height="168" viewBox="0 0 168 168" className="overflow-visible" aria-label={`Risk score: ${score}`}>
      <defs>
        <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%"   stopColor={g1} />
          <stop offset="100%" stopColor={g2} />
        </linearGradient>
      </defs>
      {/* Track */}
      <circle
        cx="84" cy="84" r={r}
        fill="none"
        stroke="rgba(255,255,255,0.05)"
        strokeWidth={stroke}
      />
      {/* Fill */}
      <motion.circle
        cx="84" cy="84" r={r}
        fill="none"
        stroke="url(#arcGrad)"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={circ}
        initial={{ strokeDashoffset: circ }}
        animate={{ strokeDashoffset: dash }}
        transition={{ duration: 1.4, ease: [0.34, 1.56, 0.64, 1], delay: 0.15 }}
        transform="rotate(-90 84 84)"
        style={{ filter: `drop-shadow(0 0 10px ${cfg.color}80)` }}
      />
    </svg>
  );
}

export default function RiskScoreCard({ result, isLoading }) {
  const score  = result?.summary?.riskScore ?? null;
  const action = result?.summary?.action;
  const cfg    = getLevel(score ?? 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
      className="card card-gradient-border flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        padding: '28px 20px',
        minHeight: 300,
        boxShadow: score !== null && cfg.neon
          ? '0 0 0 1px rgba(239,68,68,0.35), 0 0 40px rgba(239,68,68,0.15)'
          : 'var(--shadow-card)',
        transition: 'box-shadow 0.6s ease',
      }}
    >
      {/* Scan line when loading */}
      {isLoading && <div className="scan-line" />}

      {/* Ambient glow */}
      {score !== null && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 50% 40%, ${cfg.glow} 0%, transparent 60%)`,
            transition: 'background 0.6s ease',
          }}
        />
      )}

      <div className="text-xs font-semibold uppercase tracking-widest mb-4 relative z-10"
        style={{ color: 'var(--text-muted)', letterSpacing: '0.12em' }}>
        Risk Score
      </div>

      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center gap-5 py-8 relative z-10"
          >
            {/* Wave bars */}
            <div className="flex items-end gap-1" style={{ height: 44 }}>
              {[0,1,2,3,4,5].map(i => (
                <motion.div
                  key={i}
                  className="w-2 rounded-full"
                  style={{ background: `hsl(${235 + i * 20}, 80%, 65%)` }}
                  animate={{ height: ['10px', '40px', '10px'] }}
                  transition={{ duration: 0.85, repeat: Infinity, delay: i * 0.12, ease: 'easeInOut' }}
                />
              ))}
            </div>
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              AI Scoring…
            </p>
          </motion.div>
        ) : score !== null ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center w-full relative z-10"
          >
            {/* Gauge */}
            <div className="relative">
              <Gauge score={score} cfg={cfg} />
              {/* Center text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <motion.div
                  className="font-black leading-none"
                  style={{ fontSize: '2.6rem', color: cfg.color }}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 1, type: 'spring', stiffness: 260, damping: 22 }}
                >
                  {score}
                </motion.div>
                <div className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>/100</div>
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full px-4 mt-1 mb-4">
              <div className="progress-track">
                <motion.div
                  className="progress-fill"
                  style={{ background: `linear-gradient(90deg, ${cfg.gradient[0]}, ${cfg.gradient[1]})` }}
                  initial={{ width: 0 }}
                  animate={{ width: `${score}%` }}
                  transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 0.3 }}
                />
              </div>
              <div className="flex justify-between mt-1.5">
                {['Low','Med','High'].map(l => (
                  <span key={l} className="text-xs" style={{ color: 'var(--text-muted)' }}>{l}</span>
                ))}
              </div>
            </div>

            {/* Action badge */}
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 }}
              className="flex items-center gap-2.5 px-5 py-2.5 rounded-2xl"
              style={{
                background: cfg.bg,
                border: `1px solid ${cfg.border}`,
                animation: cfg.neon ? 'neonPulse 2.2s ease-in-out infinite' : 'none',
              }}
            >
              <ActionIcon action={action} color={cfg.color} size={20} />
              <div>
                <div className="font-black text-base tracking-wide" style={{ color: cfg.color }}>
                  {action}
                </div>
                <div className="text-xs" style={{ color: 'var(--text-muted)' }}>{cfg.label}</div>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.45 }}
            className="flex flex-col items-center gap-4 py-10 relative z-10"
          >
            <div
              className="w-24 h-24 rounded-full flex items-center justify-center"
              style={{ border: '2px dashed rgba(99,102,241,0.2)', background: 'rgba(99,102,241,0.03)' }}
            >
              <Shield size={36} style={{ color: 'rgba(99,102,241,0.25)' }} strokeWidth={1.5} />
            </div>
            <p className="text-sm text-center leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Submit a transaction<br />to see the risk analysis
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
