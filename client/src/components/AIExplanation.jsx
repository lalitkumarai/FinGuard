import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, MessageCircle, Flag, Cpu, ChevronUp, ChevronDown, Bot } from 'lucide-react';

const TABS = [
  { id: 'explanation', label: 'Explanation', icon: MessageCircle },
  { id: 'factors',     label: 'Risk Factors', icon: Flag },
  { id: 'agents',      label: 'Agent Details', icon: Cpu },
];

const AGENT_META = [
  { key: 'detection', label: '🕵️ Detection',    color: '#818CF8' },
  { key: 'behavior',  label: '🧠 Behavior',      color: '#A78BFA' },
  { key: 'risk',      label: '📊 Risk Scoring',  color: '#67E8F9' },
  { key: 'action',    label: '⚡ Action',         color: '#FCD34D' },
];

function mdToHtml(text) {
  if (!text) return '';
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong style="color:#C7D2FE;font-weight:600">$1</strong>')
    .replace(/\n\n/g, '</p><p style="margin-top:10px">')
    .replace(/\n/g, '<br/>');
}

export default function AIExplanation({ result, isLoading }) {
  const [open, setOpen] = useState(true);
  const [tab, setTab] = useState('explanation');

  const explanation = result?.summary?.explanation;
  const keyFactors  = result?.summary?.keyFactors || [];
  const agents      = result?.agents;

  return (
    <div className="card card-gradient-border overflow-hidden">
      {/* Panel header */}
      <div
        className="flex items-center gap-3 px-5 py-4 cursor-pointer select-none"
        style={{ borderBottom: open ? '1px solid var(--border-subtle)' : 'none' }}
        onClick={() => setOpen(o => !o)}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.12))', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          <Brain size={16} style={{ color: '#818CF8' }} strokeWidth={1.8} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
            AI Explainability Engine
          </h3>
          <p className="text-xs truncate" style={{ color: 'var(--text-muted)' }}>
            Human-readable analysis from the Communication Agent
          </p>
        </div>
        {result && !isLoading && (
          <span
            className="text-xs font-semibold px-2.5 py-1 rounded-full flex-shrink-0"
            style={{ background: 'rgba(16,185,129,0.1)', color: '#34D399', border: '1px solid rgba(16,185,129,0.2)' }}
          >
            Analysis Ready
          </span>
        )}
        <button className="btn-icon flex-shrink-0" style={{ width: 28, height: 28 }}>
          {open ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <div className="p-5">
              {isLoading ? (
                /* AI thinking animation */
                <div className="flex gap-4 items-start">
                  <div
                    className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                    style={{ background: 'rgba(99,102,241,0.12)', border: '1px solid rgba(99,102,241,0.2)' }}
                  >
                    <Bot size={14} style={{ color: '#818CF8' }} strokeWidth={1.8} />
                  </div>
                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold" style={{ color: '#818CF8' }}>FinGuard AI</span>
                      <span className="text-xs" style={{ color: 'var(--text-muted)' }}>is thinking</span>
                      <div className="flex gap-1 ml-0.5">
                        {[0,1,2].map(i => (
                          <span
                            key={i}
                            className="typing-dot"
                            style={{ animationDelay: `${i * 0.22}s` }}
                          />
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2.5">
                      {[95, 78, 55, 35].map((w, i) => (
                        <div key={i} className="skeleton h-3.5 rounded-md" style={{ width: `${w}%` }} />
                      ))}
                    </div>
                  </div>
                </div>

              ) : result ? (
                <>
                  {/* Tab bar */}
                  <div
                    className="flex gap-0.5 mb-5 p-1 rounded-xl"
                    style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-subtle)' }}
                  >
                    {TABS.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        onClick={() => setTab(id)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-semibold transition-all"
                        style={{
                          background: tab === id ? 'rgba(99,102,241,0.14)' : 'transparent',
                          color: tab === id ? '#A5B4FC' : 'var(--text-muted)',
                          border: tab === id ? '1px solid rgba(99,102,241,0.25)' : '1px solid transparent',
                        }}
                      >
                        <Icon size={11} strokeWidth={tab === id ? 2.5 : 2} />
                        {label}
                      </button>
                    ))}
                  </div>

                  <AnimatePresence mode="wait">
                    {tab === 'explanation' && (
                      <motion.div
                        key="expl"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="flex gap-3 items-start">
                          <div
                            className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 mt-1"
                            style={{ background: 'linear-gradient(135deg,rgba(99,102,241,0.2),rgba(139,92,246,0.15))', border: '1px solid rgba(99,102,241,0.25)' }}
                          >
                            <Bot size={14} style={{ color: '#818CF8' }} strokeWidth={1.8} />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="text-xs font-bold" style={{ color: '#818CF8' }}>FinGuard AI</span>
                              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>· just now</span>
                            </div>
                            <div
                              className="chat-bubble"
                              dangerouslySetInnerHTML={{ __html: `<p>${mdToHtml(explanation)}</p>` }}
                            />
                          </div>
                        </div>
                      </motion.div>
                    )}

                    {tab === 'factors' && (
                      <motion.div
                        key="factors"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-2"
                      >
                        {keyFactors.length > 0 ? keyFactors.map((f, i) => (
                          <motion.div
                            key={f}
                            initial={{ opacity: 0, x: -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.07 }}
                            className="flex items-center gap-3 p-3 rounded-xl"
                            style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.14)' }}
                          >
                            <Flag size={13} style={{ color: '#F87171', flexShrink: 0 }} strokeWidth={2} />
                            <span className="text-sm capitalize flex-1" style={{ color: 'var(--text-primary)' }}>
                              {f.replace(/_/g, ' ')}
                            </span>
                            <div className="w-2 h-2 rounded-full bg-red-400" />
                          </motion.div>
                        )) : (
                          <div className="text-center py-8">
                            <div className="text-3xl mb-2">✅</div>
                            <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                              No risk factors identified
                            </p>
                          </div>
                        )}
                      </motion.div>
                    )}

                    {tab === 'agents' && agents && (
                      <motion.div
                        key="agents"
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        transition={{ duration: 0.2 }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
                      >
                        {AGENT_META.map(({ key, label, color }, i) => {
                          const d = agents[key];
                          if (!d) return null;
                          return (
                            <motion.div
                              key={key}
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.08 }}
                              className="rounded-xl p-3"
                              style={{ background: `${color}08`, border: `1px solid ${color}18` }}
                            >
                              <div className="flex items-center justify-between mb-1.5">
                                <span className="text-xs font-bold" style={{ color }}>{label}</span>
                                <div
                                  className="text-xs font-mono font-bold px-2 py-0.5 rounded-full"
                                  style={{ background: `${color}15`, color, border: `1px solid ${color}25` }}
                                >
                                  {d.score}/100
                                </div>
                              </div>
                              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {d.reason || d.message || '—'}
                              </p>
                              {/* Mini bar */}
                              <div className="progress-track mt-2">
                                <motion.div
                                  className="progress-fill"
                                  style={{ background: color }}
                                  initial={{ width: 0 }}
                                  animate={{ width: `${d.score}%` }}
                                  transition={{ duration: 0.9, delay: 0.2 + i * 0.08 }}
                                />
                              </div>
                            </motion.div>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <div className="text-center py-10">
                  <div
                    className="w-14 h-14 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                    style={{ background: 'rgba(99,102,241,0.06)', border: '1px solid rgba(99,102,241,0.12)' }}
                  >
                    <Brain size={24} style={{ color: 'rgba(99,102,241,0.35)' }} strokeWidth={1.5} />
                  </div>
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                    AI explanation appears here after analysis
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
