import React from 'react';
import { motion } from 'framer-motion';

const AGENTS = [
  { step: 1, label: 'Detection Agent',     icon: '🕵️', color: '#818CF8', desc: 'Scanning for fraud patterns'       },
  { step: 2, label: 'Behavior Agent',      icon: '🧠', color: '#A78BFA', desc: 'Profiling user behavior'           },
  { step: 3, label: 'Risk Scoring Agent',  icon: '📊', color: '#67E8F9', desc: 'Calculating risk score 0–100'      },
  { step: 4, label: 'Action Agent',        icon: '⚡', color: '#FCD34D', desc: 'Determining action protocol'       },
  { step: 5, label: 'Communication Agent', icon: '💬', color: '#34D399', desc: 'Writing human explanation'         },
];

export default function LoadingOverlay({ currentStep }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-300 flex items-center justify-center"
      style={{
        background: 'rgba(11,17,32,0.75)',
        backdropFilter: 'blur(14px)',
        WebkitBackdropFilter: 'blur(14px)',
        zIndex: 300,
      }}
    >
      <motion.div
        initial={{ scale: 0.88, opacity: 0, y: 24 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.94, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 220, damping: 26 }}
        className="card card-gradient-border w-full"
        style={{
          maxWidth: 360,
          margin: '0 16px',
          padding: '32px 28px',
          boxShadow: '0 0 0 1px rgba(99,102,241,0.3), 0 40px 80px rgba(0,0,0,0.55)',
        }}
      >
        {/* Animated shield */}
        <div className="relative mx-auto mb-7" style={{ width: 80, height: 80 }}>
          {/* Outer rotating ring */}
          <motion.div
            className="absolute inset-0 rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
            style={{
              background: 'conic-gradient(from 0deg, #6366F1, #8B5CF6, #06B6D4, #6366F1)',
              padding: 2,
              WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              WebkitMaskComposite: 'xor',
              mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
              maskComposite: 'exclude',
            }}
          />
          {/* Inner counter-rotating ring */}
          <motion.div
            className="absolute rounded-full"
            style={{ inset: 10 }}
            animate={{ rotate: -360 }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
          >
            <div
              className="w-full h-full rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #10B981, #06B6D4, #10B981)',
                padding: 1.5,
                WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                WebkitMaskComposite: 'xor',
                mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
                maskComposite: 'exclude',
              }}
            />
          </motion.div>
          {/* Center */}
          <div className="absolute inset-0 flex items-center justify-center text-2xl">🛡️</div>
        </div>

        <h3
          className="text-center font-bold mb-1"
          style={{
            fontSize: '1.1rem',
            background: 'linear-gradient(135deg, #F1F5F9, #A5B4FC)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Analyzing Transaction
        </h3>
        <p className="text-center text-xs mb-6" style={{ color: 'var(--text-muted)' }}>
          Running 5 AI agents sequentially
        </p>

        {/* Steps */}
        <div className="space-y-2 mb-5">
          {AGENTS.map(agent => {
            const isDone    = agent.step < currentStep;
            const isRunning = agent.step === currentStep;
            const isPending = agent.step > currentStep;

            return (
              <motion.div
                key={agent.step}
                animate={{
                  opacity: isPending ? 0.3 : 1,
                  background: isRunning ? `${agent.color}0c` : isDone ? 'rgba(16,185,129,0.05)' : 'transparent',
                }}
                transition={{ duration: 0.3 }}
                className="flex items-center gap-3 p-2.5 rounded-xl"
                style={{ border: `1px solid ${isRunning ? `${agent.color}35` : isDone ? 'rgba(16,185,129,0.18)' : 'rgba(255,255,255,0.04)'}` }}
              >
                <div
                  className="w-8 h-8 rounded-xl flex items-center justify-center text-sm flex-shrink-0"
                  style={{
                    background: isRunning ? agent.color
                      : isDone    ? 'rgba(16,185,129,0.15)'
                      : 'rgba(255,255,255,0.05)',
                    color: isRunning ? 'white' : isDone ? '#34D399' : 'var(--text-muted)',
                    fontWeight: 700,
                  }}
                >
                  {isRunning ? (
                    <div
                      className="w-4 h-4 rounded-full border-2 border-white"
                      style={{ borderTopColor: 'transparent', animation: 'rotateSpin 0.7s linear infinite' }}
                    />
                  ) : isDone ? '✓' : agent.icon}
                </div>

                <div className="flex-1 min-w-0">
                  <div
                    className="text-xs font-semibold"
                    style={{ color: isRunning ? agent.color : isDone ? '#34D399' : 'var(--text-muted)' }}
                  >
                    {agent.label}
                  </div>
                  {isRunning && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {agent.desc}
                    </motion.div>
                  )}
                </div>

                <span
                  className="text-xs font-semibold flex-shrink-0"
                  style={{ color: isRunning ? agent.color : isDone ? '#34D399' : 'transparent' }}
                >
                  {isRunning ? '●' : isDone ? '✓' : ''}
                </span>
              </motion.div>
            );
          })}
        </div>

        {/* Progress */}
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            style={{ background: 'linear-gradient(90deg, #6366F1, #8B5CF6, #06B6D4)' }}
            animate={{ width: `${(currentStep / 5) * 100}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
        <p className="text-center text-xs mt-2" style={{ color: 'var(--text-muted)' }}>
          {currentStep} of 5 agents complete
        </p>
      </motion.div>
    </motion.div>
  );
}
