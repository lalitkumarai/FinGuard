import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import toast from 'react-hot-toast';

import StatsCards from './StatsCards.jsx';
import TransactionForm from './TransactionForm.jsx';
import RiskScoreCard from './RiskScoreCard.jsx';
import AlertsPanel from './AlertsPanel.jsx';
import AIExplanation from './AIExplanation.jsx';
import TransactionTable from './TransactionTable.jsx';
import RiskChart from './RiskChart.jsx';
import AgentPipeline from './AgentPipeline.jsx';
import LoadingOverlay from './LoadingOverlay.jsx';

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 1, 0.5, 1] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.07 } },
};

export default function Dashboard() {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [result, setResult] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({ allow: 0, verify: 0, block: 0, total: 0 });

  const analyze = useCallback(async (formData) => {
    setIsAnalyzing(true);
    setResult(null);
    const step = (n, ms) => new Promise(r => setTimeout(() => { setCurrentStep(n); r(); }, ms));

    try {
      const apiCall = axios.post('/api/analyze-transaction', formData);
      await step(1, 100);
      await step(2, 680);
      await step(3, 1280);
      await step(4, 1750);
      await step(5, 2100);

      const { data } = await apiCall;
      setResult(data);
      setCurrentStep(0);

      setTransactions(prev => [{
        id: data.transactionId,
        amount: formData.amount,
        location: `${formData.location?.city}, ${formData.location?.country}`,
        action: data.summary.action,
        riskScore: data.summary.riskScore,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        device: formData.device?.type,
        category: formData.merchantCategory,
      }, ...prev].slice(0, 20));

      const a = data.summary.action.toLowerCase();
      setStats(p => ({
        allow:  p.allow  + (a === 'allow'  ? 1 : 0),
        verify: p.verify + (a === 'verify' ? 1 : 0),
        block:  p.block  + (a === 'block'  ? 1 : 0),
        total:  p.total  + 1,
      }));

      if (data.summary.action === 'BLOCK') {
        toast.error(`🚫 BLOCKED — Risk: ${data.summary.riskScore}/100`);
      } else if (data.summary.action === 'VERIFY') {
        toast(`⚠️ Verify Required — Risk: ${data.summary.riskScore}/100`, {
          icon: '🔐',
          style: { color: '#FCD34D', border: '1px solid rgba(245,158,11,0.3)', background: 'rgba(17,24,39,0.95)', borderRadius: '12px', fontFamily: 'Inter' },
        });
      } else {
        toast.success(`✅ Approved — Risk: ${data.summary.riskScore}/100`);
      }
    } catch {
      toast.error('⚡ Cannot reach backend. Is server running on :5000?');
    } finally {
      setIsAnalyzing(false);
      setCurrentStep(0);
    }
  }, []);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className="space-y-6">

      {/* ── Hero Header ── */}
      <motion.div variants={fadeUp} className="flex items-end justify-between gap-4 flex-wrap">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            <span
              className="text-xs font-semibold uppercase tracking-widest"
              style={{ color: 'var(--text-muted)', letterSpacing: '0.1em' }}
            >
              Live Monitoring
            </span>
          </div>
          <h2
            className="font-bold leading-tight"
            style={{
              fontSize: 'clamp(1.5rem, 2.5vw, 2rem)',
              background: 'linear-gradient(135deg, #F1F5F9 0%, #A5B4FC 50%, #67E8F9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            Fraud Intelligence
          </h2>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            5 autonomous AI agents · Real-time analysis · Explainable decisions
          </p>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          {[
            { label: 'System Online', color: '#10B981', bg: 'rgba(16,185,129,0.08)', border: 'rgba(16,185,129,0.2)' },
            { label: '5 Agents Active', color: '#818CF8', bg: 'rgba(99,102,241,0.08)', border: 'rgba(99,102,241,0.2)' },
          ].map(p => (
            <div
              key={p.label}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
              style={{ background: p.bg, border: `1px solid ${p.border}`, color: p.color }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: p.color }}
              />
              {p.label}
            </div>
          ))}
        </div>
      </motion.div>

      {/* ── Stats ── */}
      <motion.div variants={fadeUp}>
        <StatsCards stats={stats} />
      </motion.div>

      {/* ── Main Grid ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
        {/* Left column */}
        <motion.div variants={fadeUp} className="xl:col-span-1 flex flex-col gap-5">
          <TransactionForm onSubmit={analyze} isLoading={isAnalyzing} />
          <AgentPipeline currentStep={currentStep} isActive={isAnalyzing} />
        </motion.div>

        {/* Right columns */}
        <motion.div variants={fadeUp} className="xl:col-span-2 flex flex-col gap-5">
          {/* Row 1: Risk + Alerts */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <RiskScoreCard result={result} isLoading={isAnalyzing} />
            <AlertsPanel result={result} stats={stats} />
          </div>

          {/* AI Explanation */}
          <AIExplanation result={result} isLoading={isAnalyzing} />

          {/* Row 3: Chart + Table */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <RiskChart transactions={transactions} />
            <TransactionTable transactions={transactions} />
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {isAnalyzing && <LoadingOverlay currentStep={currentStep} />}
      </AnimatePresence>
    </motion.div>
  );
}
