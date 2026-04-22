import React from 'react';
import { motion } from 'framer-motion';

const AGENTS = [
  { step: 1, label: 'Detection Agent',     sub: 'Scanning fraud patterns',      icon: '🕵️', color: '#818CF8' },
  { step: 2, label: 'Behavior Agent',      sub: 'Analyzing user history',       icon: '🧠', color: '#A78BFA' },
  { step: 3, label: 'Risk Scoring Agent',  sub: 'Computing 0–100 risk score',   icon: '📊', color: '#67E8F9' },
  { step: 4, label: 'Action Agent',        sub: 'Allow / Verify / Block',       icon: '⚡', color: '#FCD34D' },
  { step: 5, label: 'Communication Agent', sub: 'Generating AI explanation',    icon: '💬', color: '#34D399' },
];

export default function AgentPipeline({ currentStep, isActive }) {
  const getStatus = (s) => {
    if (!isActive && currentStep === 0) return 'idle';
    if (s < currentStep) return 'done';
    if (s === currentStep) return 'running';
    return 'pending';
  };

  const pct = isActive ? Math.round((currentStep / 5) * 100) : 0;

  return (
    <div className="card card-gradient-border" style={{ padding: '20px' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div
            className="w-1.5 h-1.5 rounded-full transition-colors duration-500"
            style={{ background: isActive ? '#818CF8' : 'rgba(99,102,241,0.3)', boxShadow: isActive ? '0 0 8px #818CF8' : 'none' }}
          />
          <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
            Agent Pipeline
          </h3>
        </div>
        {isActive && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-xs font-semibold px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(99,102,241,0.12)', color: '#A5B4FC', border: '1px solid rgba(99,102,241,0.25)' }}
          >
            Step {currentStep}/5
          </motion.span>
        )}
      </div>

      <div className="space-y-1.5">
        {AGENTS.map(agent => {
          const status = getStatus(agent.step);
          const isRunning = status === 'running';
          const isDone    = status === 'done';
          const isPending = status === 'pending';

          return (
            <motion.div
              key={agent.step}
              animate={{
                background: isRunning
                  ? `${agent.color}0a`
                  : isDone ? 'rgba(16,185,129,0.05)' : 'transparent',
                borderColor: isRunning
                  ? `${agent.color}40`
                  : isDone ? 'rgba(16,185,129,0.2)' : 'rgba(255,255,255,0.04)',
              }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 p-2.5 rounded-xl border"
              style={{ opacity: isPending ? 0.35 : 1, transition: 'opacity 0.3s' }}
            >
              {/* Step indicator */}
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 text-sm"
                style={{
                  background: isRunning
                    ? agent.color
                    : isDone ? 'rgba(16,185,129,0.15)' : 'rgba(255,255,255,0.04)',
                  color: isRunning ? 'white' : isDone ? '#34D399' : 'var(--text-muted)',
                  fontWeight: 700,
                }}
              >
                {isRunning ? (
                  <div
                    className="w-4 h-4 rounded-full border-2 border-white"
                    style={{ borderTopColor: 'transparent', animation: 'rotateSpin 0.7s linear infinite' }}
                  />
                ) : isDone ? '✓' : agent.step}
              </div>

              <div className="flex-1 min-w-0">
                <div
                  className="text-xs font-semibold truncate"
                  style={{ color: isRunning ? agent.color : isDone ? '#34D399' : 'var(--text-secondary)' }}
                >
                  {agent.label}
                </div>
                <div className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                  {isRunning ? agent.sub : isDone ? 'Completed ✓' : 'Waiting'}
                </div>
              </div>

              <span className="text-base flex-shrink-0" style={{ opacity: isRunning || isDone ? 1 : 0.3 }}>
                {agent.icon}
              </span>
            </motion.div>
          );
        })}
      </div>

      {/* Overall progress */}
      <div className="mt-4">
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)' }}
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.4, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  );
}
