/**
 * Behavior Analysis Agent
 * Compares current transaction against user's historical behavior.
 * Detects anomalies in patterns, velocity, and geographic shifts.
 */

const { callGemini, isGeminiAvailable } = require('../utils/geminiClient');

/**
 * Smart mock behavior analysis
 */
const mockBehaviorAnalysis = (transaction) => {
  const { amount, hour, transactionsLastHour, avgTransaction, accountAgeDays, device } = transaction;

  const flags = [];
  let behaviorScore = 5;

  // New account risk
  if (accountAgeDays < 7) { flags.push('new_account'); behaviorScore += 30; }
  else if (accountAgeDays < 30) { flags.push('young_account'); behaviorScore += 10; }

  // Amount deviation from average
  if (avgTransaction) {
    const ratio = amount / avgTransaction;
    if (ratio > 20) { flags.push('extreme_amount_deviation'); behaviorScore += 35; }
    else if (ratio > 10) { flags.push('high_amount_deviation'); behaviorScore += 20; }
    else if (ratio > 5)  { flags.push('moderate_amount_deviation'); behaviorScore += 10; }
  }

  // Velocity burst
  if (transactionsLastHour > 8) { flags.push('velocity_burst'); behaviorScore += 30; }
  else if (transactionsLastHour > 4) { flags.push('elevated_velocity'); behaviorScore += 15; }

  // Unusual hour for user
  const isOffHours = hour >= 23 || hour <= 5;
  if (isOffHours) { flags.push('unusual_transaction_hour'); behaviorScore += 15; }

  // Unknown device
  if (device?.isKnown === false) { flags.push('first_time_device'); behaviorScore += 20; }

  behaviorScore = Math.min(behaviorScore, 98);

  let anomalyLevel = 'low';
  if (behaviorScore >= 70) anomalyLevel = 'high';
  else if (behaviorScore >= 40) anomalyLevel = 'medium';

  return {
    result: anomalyLevel === 'high' ? 'anomalous' : anomalyLevel === 'medium' ? 'unusual' : 'normal',
    anomaly_level: anomalyLevel,
    velocity_flag: transactionsLastHour > 4,
    pattern_flags: flags,
    behavior_score: behaviorScore,
    reason: flags.length
      ? `Behavioral anomalies found: ${flags.map(f => f.replace(/_/g, ' ')).join(', ')}.`
      : 'User behavior is consistent with historical patterns.',
    score: behaviorScore,
  };
};

/**
 * Run the Behavior Analysis Agent
 */
const runBehaviorAgent = async (transaction, detectionResult) => {
  if (process.env.USE_REAL_AI === 'true' && isGeminiAvailable()) {
    const prompt = `
You are a Behavior Analysis AI Agent. Analyze user behavior patterns for this transaction.

Transaction: ${JSON.stringify(transaction, null, 2)}
Detection Result: ${JSON.stringify(detectionResult, null, 2)}

Look for: deviations from average spending, velocity patterns, new devices, account age risk.

Return ONLY valid JSON (no markdown):
{
  "result": "anomalous" or "unusual" or "normal",
  "anomaly_level": "high" or "medium" or "low",
  "velocity_flag": true or false,
  "pattern_flags": ["flag1", "flag2"],
  "behavior_score": number (0-100),
  "reason": "brief explanation",
  "score": number (0-100)
}`;
    try {
      return await callGemini(prompt);
    } catch (e) {
      console.warn('Behavior Agent: Gemini failed, using mock →', e.message);
    }
  }
  return mockBehaviorAnalysis(transaction);
};

module.exports = { runBehaviorAgent };
