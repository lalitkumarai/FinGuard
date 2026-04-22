import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpDown } from 'lucide-react';

function badge(action) {
  return {
    ALLOW:  { cls: 'badge-allow',  label: 'Allow'  },
    VERIFY: { cls: 'badge-verify', label: 'Verify' },
    BLOCK:  { cls: 'badge-block',  label: 'Block'  },
  }[action] || { cls: '', label: action };
}

function scoreColor(s) {
  if (s >= 80) return '#F87171';
  if (s >= 40) return '#FCD34D';
  return '#34D399';
}

export default function TransactionTable({ transactions }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
      className="card card-gradient-border"
      style={{ padding: '20px' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <ArrowUpDown size={15} style={{ color: '#818CF8' }} strokeWidth={1.8} />
        <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Transaction Log</h3>
        <span
          className="ml-auto text-xs font-semibold px-2 py-0.5 rounded-full"
          style={{ background: 'rgba(99,102,241,0.1)', color: '#818CF8', border: '1px solid rgba(99,102,241,0.2)' }}
        >
          {transactions.length} records
        </span>
      </div>

      {transactions.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center"
            style={{ background: 'rgba(99,102,241,0.05)', border: '1px dashed rgba(99,102,241,0.18)' }}
          >
            <ArrowUpDown size={18} style={{ color: 'rgba(99,102,241,0.3)' }} strokeWidth={1.5} />
          </div>
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            No transactions yet
          </p>
        </div>
      ) : (
        <div className="overflow-auto" style={{ maxHeight: 230 }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Amount</th>
                <th>Location</th>
                <th>Score</th>
                <th>Status</th>
                <th>Time</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {transactions.map((tx, i) => {
                  const b  = badge(tx.action);
                  const sc = scoreColor(tx.riskScore);
                  return (
                    <motion.tr
                      key={tx.id}
                      initial={{ opacity: 0, y: -8, backgroundColor: 'rgba(99,102,241,0.07)' }}
                      animate={{ opacity: 1, y: 0, backgroundColor: 'rgba(0,0,0,0)' }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35, delay: i === 0 ? 0 : 0 }}
                      layout
                    >
                      <td>
                        <span className="font-mono text-xs font-bold" style={{ color: 'var(--text-primary)' }}>
                          ₹{Number(tx.amount).toLocaleString('en-IN')}
                        </span>
                      </td>
                      <td>
                        <span className="text-xs truncate block" style={{ color: 'var(--text-secondary)', maxWidth: 100 }}>
                          {tx.location}
                        </span>
                      </td>
                      <td>
                        <div className="flex items-center gap-1.5">
                          <div
                            className="w-8 h-1.5 rounded-full overflow-hidden"
                            style={{ background: 'rgba(255,255,255,0.06)' }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{ width: `${tx.riskScore}%`, background: sc }}
                            />
                          </div>
                          <span className="font-mono text-xs font-bold" style={{ color: sc }}>
                            {tx.riskScore}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className={`badge ${b.cls}`}>{b.label}</span>
                      </td>
                      <td>
                        <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                          {tx.time}
                        </span>
                      </td>
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
