import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Shuffle, DollarSign, Clock, MapPin, Smartphone, BarChart2, Users, Tag } from 'lucide-react';

const FAKES = [
  { amount: 499,   hour: 14, locationCountry: 'India',   locationCity: 'Mumbai',    deviceType: 'mobile',  deviceKnown: 'true',  transactionsLastHour: 1, avgTransaction: 750,  accountAgeDays: 365, merchantCategory: 'grocery',       label: '💚 Normal' },
  { amount: 48500, hour: 2,  locationCountry: 'India',   locationCity: 'Delhi',     deviceType: 'desktop', deviceKnown: 'false', transactionsLastHour: 6, avgTransaction: 1200, accountAgeDays: 45,  merchantCategory: 'wire_transfer', label: '⚠️ Suspicious' },
  { amount: 95000, hour: 3,  locationCountry: 'Nigeria', locationCity: 'Lagos',     deviceType: 'mobile',  deviceKnown: 'false', transactionsLastHour: 9, avgTransaction: 800,  accountAgeDays: 8,   merchantCategory: 'crypto',        label: '🚫 Critical' },
  { amount: 22000, hour: 22, locationCountry: 'India',   locationCity: 'Bangalore', deviceType: 'mobile',  deviceKnown: 'false', transactionsLastHour: 3, avgTransaction: 2000, accountAgeDays: 120, merchantCategory: 'electronics',   label: '⚠️ Medium' },
  { amount: 350,   hour: 9,  locationCountry: 'India',   locationCity: 'Pune',      deviceType: 'mobile',  deviceKnown: 'true',  transactionsLastHour: 1, avgTransaction: 500,  accountAgeDays: 730, merchantCategory: 'food',          label: '💚 Safe' },
];

const CATS = ['grocery','food','electronics','clothing','fuel','healthcare','travel','wire_transfer','crypto','entertainment','general'];

function Field({ label, icon: Icon, children }) {
  return (
    <div>
      <label className="input-label">
        {Icon && <Icon size={9} strokeWidth={2.5} />}
        {label}
      </label>
      {children}
    </div>
  );
}

export default function TransactionForm({ onSubmit, isLoading }) {
  const [form, setForm] = useState({
    amount: '', hour: new Date().getHours(),
    locationCountry: 'India', locationCity: 'Mumbai',
    deviceType: 'mobile', deviceKnown: 'true',
    transactionsLastHour: 1, avgTransaction: 1000,
    accountAgeDays: 365, merchantCategory: 'general',
  });

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));
  const isOff = form.hour >= 23 || form.hour <= 5;

  const randomFake = () => {
    const f = FAKES[Math.floor(Math.random() * FAKES.length)];
    setForm(p => ({ ...p, ...f }));
    toast ? null : null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.amount) return;
    onSubmit({
      amount: parseFloat(form.amount),
      hour: parseInt(form.hour),
      location: { country: form.locationCountry, city: form.locationCity },
      device: { type: form.deviceType, isKnown: form.deviceKnown === 'true', os: 'Unknown' },
      transactionsLastHour: parseInt(form.transactionsLastHour),
      avgTransaction: parseFloat(form.avgTransaction),
      accountAgeDays: parseInt(form.accountAgeDays),
      merchantCategory: form.merchantCategory,
    });
  };

  return (
    <div className="card card-gradient-border" style={{ padding: '22px' }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-bold text-sm" style={{ color: 'var(--text-primary)' }}>
            Analyze Transaction
          </h3>
          <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
            Pipeline: 5 agents sequential
          </p>
        </div>
        <motion.button
          type="button"
          onClick={randomFake}
          disabled={isLoading}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="btn-secondary"
          style={{ padding: '7px 12px', fontSize: '0.78rem' }}
        >
          <Shuffle size={12} strokeWidth={2.5} />
          Fake
        </motion.button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Amount */}
        <Field label="Amount (₹)" icon={DollarSign}>
          <input
            type="number"
            className="input-field"
            placeholder="e.g. 50,000"
            value={form.amount}
            onChange={e => set('amount', e.target.value)}
            min="0"
            required
          />
        </Field>

        {/* Hour */}
        <Field label="Transaction Hour" icon={Clock}>
          <div className="flex items-center gap-3 mt-1">
            <input
              type="range" min="0" max="23"
              value={form.hour}
              onChange={e => set('hour', e.target.value)}
              className="flex-1 h-1.5 rounded-full"
              style={{ accentColor: isOff ? '#EF4444' : '#6366F1', cursor: 'pointer' }}
            />
            <div
              className="font-mono text-xs font-bold px-2 py-1 rounded-lg flex-shrink-0 min-w-14 text-center"
              style={{
                background: isOff ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)',
                color: isOff ? '#F87171' : '#A5B4FC',
                border: `1px solid ${isOff ? 'rgba(239,68,68,0.25)' : 'rgba(99,102,241,0.25)'}`,
              }}
            >
              {String(form.hour).padStart(2, '0')}:00
            </div>
          </div>
          {isOff && (
            <p className="text-xs mt-1 font-medium" style={{ color: '#F87171' }}>
              ⚠️ Off-hours transaction detected
            </p>
          )}
        </Field>

        {/* Location */}
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Country" icon={MapPin}>
            <input type="text" className="input-field" value={form.locationCountry}
              onChange={e => set('locationCountry', e.target.value)} placeholder="India" />
          </Field>
          <Field label="City">
            <input type="text" className="input-field" value={form.locationCity}
              onChange={e => set('locationCity', e.target.value)} placeholder="Mumbai" />
          </Field>
        </div>

        {/* Device */}
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Device" icon={Smartphone}>
            <select className="input-field" value={form.deviceType} onChange={e => set('deviceType', e.target.value)}>
              <option value="mobile">📱 Mobile</option>
              <option value="desktop">💻 Desktop</option>
              <option value="tablet">📟 Tablet</option>
              <option value="unknown">❓ Unknown</option>
            </select>
          </Field>
          <Field label="Trusted">
            <select className="input-field" value={form.deviceKnown} onChange={e => set('deviceKnown', e.target.value)}>
              <option value="true">✅ Yes</option>
              <option value="false">❌ No</option>
            </select>
          </Field>
        </div>

        {/* Velocity + Avg */}
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Txns/Hour" icon={BarChart2}>
            <input type="number" min="0" max="99" className="input-field"
              value={form.transactionsLastHour} onChange={e => set('transactionsLastHour', e.target.value)} />
          </Field>
          <Field label="Avg Txn (₹)">
            <input type="number" min="0" className="input-field"
              value={form.avgTransaction} onChange={e => set('avgTransaction', e.target.value)} />
          </Field>
        </div>

        {/* Account age + Category */}
        <div className="grid grid-cols-2 gap-2.5">
          <Field label="Account Age (days)" icon={Users}>
            <input type="number" min="0" className="input-field"
              value={form.accountAgeDays} onChange={e => set('accountAgeDays', e.target.value)} />
          </Field>
          <Field label="Category" icon={Tag}>
            <select className="input-field" value={form.merchantCategory} onChange={e => set('merchantCategory', e.target.value)}>
              {CATS.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </Field>
        </div>

        {/* Submit */}
        <motion.button
          type="submit"
          disabled={isLoading}
          whileHover={{ scale: isLoading ? 1 : 1.015 }}
          whileTap={{ scale: 0.985 }}
          className="btn-primary w-full justify-center py-3 mt-1"
          style={{ fontSize: '0.9rem' }}
        >
          {isLoading ? (
            <>
              <div className="flex gap-0.5 items-end" style={{ height: 18 }}>
                {[0,1,2,3,4].map(i => (
                  <span
                    key={i}
                    className="wave-bar"
                    style={{ animationDelay: `${i * 0.12}s`, height: 14 }}
                  />
                ))}
              </div>
              <span>Analyzing...</span>
            </>
          ) : (
            <><Send size={14} strokeWidth={2.2} /><span>Analyze Transaction</span></>
          )}
        </motion.button>
      </form>
    </div>
  );
}
