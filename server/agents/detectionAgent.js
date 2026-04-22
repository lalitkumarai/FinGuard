/**
 * Detection Agent
 * Analyzes a transaction for suspicious patterns.
 * Uses Gemini AI if available, otherwise uses smart rule-based mock.
 */

const { callGemini, isGeminiAvailable } = require('../utils/geminiClient');

/**
 * Smart mock detection logic (rule-based simulation)
 */
const mockDetect = (transaction) => {
  const { amount, hour, location, device, transactionsLastHour, avgTransaction } = transaction;

  const flags = [];
  let confidence = 10;

  // High amount rule
  if (amount > 50000) { flags.push('extremely_high_amount'); confidence += 30; }
  else if (amount > 20000) { flags.push('high_amount'); confidence += 15; }

  // Off-hours rule (11PM–5AM)
  if (hour >= 23 || hour <= 5) { flags.push('off_hours_activity'); confidence += 20; }

  // Velocity rule
  if (transactionsLastHour > 5) { flags.push('high_velocity'); confidence += 25; }
  else if (transactionsLastHour > 3) { flags.push('moderate_velocity'); confidence += 10; }

  // Amount vs average
  if (avgTransaction && amount > avgTransaction * 10) { flags.push('amount_spike'); confidence += 20; }

  // Unknown device
  if (device?.isKnown === false) { flags.push('unknown_device'); confidence += 15; }

  // Foreign location
  const highRiskLocations = ['nigeria', 'unknown', 'offshore', 'cayman'];
  if (highRiskLocations.some(l => location?.country?.toLowerCase().includes(l))) {
    flags.push('high_risk_location'); confidence += 20;
  }

  confidence = Math.min(confidence, 98);
  const isSuspicious = confidence >= 40;

  return {
    result: isSuspicious ? 'suspicious' : 'normal',
    is_suspicious: isSuspicious,
    confidence_score: confidence,
    flags,
    reason: flags.length
      ? `Detected ${flags.length} risk signal(s): ${flags.map(f => f.replace(/_/g, ' ')).join(', ')}.`
      : 'No significant risk signals detected. Transaction appears normal.',
    score: confidence,
  };
};

/**
 * Run the Detection Agent
 * @param {object} transaction - Raw transaction data
 * @returns {Promise<object>} Detection result
 */
const runDetectionAgent = async (transaction) => {
  if (process.env.USE_REAL_AI === 'true' && isGeminiAvailable()) {
    const prompt = `
You are a Fraud Detection AI Agent. Analyze this transaction and determine if it's suspicious.

Transaction Data:
${JSON.stringify(transaction, null, 2)}

Consider: amount vs average, time of day, device trust, location risk, transaction velocity.

Return ONLY valid JSON (no markdown):
{
  "result": "suspicious" or "normal",
  "is_suspicious": true or false,
  "confidence_score": number (0-100),
  "flags": ["flag1", "flag2"],
  "reason": "brief explanation",
  "score": number (0-100)
}`;
    try {
      return await callGemini(prompt);
    } catch (e) {
      console.warn('Detection Agent: Gemini failed, using mock →', e.message);
    }
  }
  return mockDetect(transaction);
};

module.exports = { runDetectionAgent };
