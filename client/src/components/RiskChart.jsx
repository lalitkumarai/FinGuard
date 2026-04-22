import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { BarChart2 } from 'lucide-react';

const SLICES = [
  { key: 'ALLOW',  name: 'Approved', color: '#34D399' },
  { key: 'VERIFY', name: 'Verify',   color: '#FCD34D' },
  { key: 'BLOCK',  name: 'Blocked',  color: '#F87171' },
];

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="card" style={{ padding: '8px 12px', border: '1px solid var(--border-dim)', boxShadow: '0 8px 32px rgba(0,0,0,0.4)' }}>
      <span className="text-xs font-bold" style={{ color: payload[0].payload.color }}>
        {payload[0].name}: {payload[0].value}
      </span>
    </div>
  );
}

export default function RiskChart({ transactions }) {
  const data = useMemo(() => {
    const c = { ALLOW: 0, VERIFY: 0, BLOCK: 0 };
    transactions.forEach(t => { if (c[t.action] !== undefined) c[t.action]++; });
    return SLICES.filter(s => c[s.key] > 0).map(s => ({ ...s, value: c[s.key] }));
  }, [transactions]);

  const total = transactions.length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
      className="card card-gradient-border"
      style={{ padding: '20px' }}
    >
      <div className="flex items-center gap-2 mb-4">
        <BarChart2 size={15} style={{ color: '#818CF8' }} strokeWidth={1.8} />
        <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>Risk Distribution</h3>
        <span className="ml-auto text-xs" style={{ color: 'var(--text-muted)' }}>
          {total} total
        </span>
      </div>

      {total === 0 ? (
        <div className="flex flex-col items-center justify-center py-10 gap-3">
          <div
            className="w-16 h-16 rounded-full border-2 border-dashed flex items-center justify-center"
            style={{ borderColor: 'rgba(99,102,241,0.18)' }}
          >
            <BarChart2 size={22} style={{ color: 'rgba(99,102,241,0.25)' }} strokeWidth={1.5} />
          </div>
          <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
            Chart updates after first analysis
          </p>
        </div>
      ) : (
        <>
          <div style={{ height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%" cy="50%"
                  innerRadius={44} outerRadius={66}
                  paddingAngle={3}
                  dataKey="value"
                  startAngle={90} endAngle={-270}
                  animationBegin={0}
                  animationDuration={900}
                  animationEasing="ease-out"
                >
                  {data.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={entry.color}
                      stroke="none"
                      style={{ filter: `drop-shadow(0 0 8px ${entry.color}60)`, cursor: 'pointer' }}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap justify-center gap-4 mt-1">
            {data.map(d => (
              <div key={d.key} className="flex items-center gap-1.5">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: d.color, boxShadow: `0 0 6px ${d.color}80` }}
                />
                <span className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                  {d.name} ({d.value})
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </motion.div>
  );
}
