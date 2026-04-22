/**
 * Communication Agent
 * Generates a human-friendly, explainable AI summary of the fraud analysis.
 * Uses Gemini if available; falls back to structured template generation.
 */

const { callGemini, isGeminiAvailable } = require('../utils/geminiClient');

/**
 * Template-based explanation generator
 */
const mockExplanation = (transaction, detectionResult, behaviorResult, riskResult, actionResult) => {
  const { amount, location, hour, device, transactionsLastHour } = transaction;
  const score = riskResult.risk_score;
  const action = actionResult.action;

  const timeStr = `${hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`;
  const locationStr = `${location?.city || 'Unknown City'}, ${location?.country || 'Unknown Country'}`;

  const allFlags = [
    ...(detectionResult.flags || []),
    ...(behaviorResult.pattern_flags || []),
  ].map(f => f.replace(/_/g, ' '));

  const flagSummary = allFlags.length > 0
    ? `The following risk signals were identified: **${allFlags.slice(0, 4).join('**, **')}**.`
    : 'No major risk signals were identified.';

  let actionExplain = '';
  if (action === 'BLOCK') {
    actionExplain = `Given the high risk score of **${score}/100**, FinGuard AI has **BLOCKED** this transaction to protect your account. Please contact your bank if this was a legitimate transaction.`;
  } else if (action === 'VERIFY') {
    actionExplain = `With a moderate risk score of **${score}/100**, FinGuard AI requires **additional verification** via OTP before proceeding. This adds a security layer while allowing legitimate transactions.`;
  } else {
    actionExplain = `The transaction received a low risk score of **${score}/100** and has been **APPROVED**. FinGuard AI found no significant fraud indicators.`;
  }

  const summary = `
FinGuard AI analyzed a transaction of **₹${amount?.toLocaleString('en-IN')}** made at **${timeStr}** from **${locationStr}** using a **${device?.isKnown ? 'trusted' : 'new/unknown'} ${device?.type || 'device'}**.

${flagSummary}

The Detection Agent assigned a confidence score of **${detectionResult.confidence_score || detectionResult.score}/100**, while the Behavior Analysis Agent identified a behavioral anomaly score of **${behaviorResult.behavior_score || behaviorResult.score}/100**. Combined, these produced a final **Risk Score of ${score}/100**.

${actionExplain}
  `.trim();

  return {
    result: 'explanation_generated',
    explanation: summary,
    summary_short: `₹${amount?.toLocaleString('en-IN')} transaction — Risk ${score}/100 — Action: ${action}`,
    key_factors: allFlags.slice(0, 5),
    score: score,
    reason: summary,
  };
};

/**
 * Run the Communication Agent
 */
const runCommunicationAgent = async (transaction, detectionResult, behaviorResult, riskResult, actionResult) => {
  if (process.env.USE_REAL_AI === 'true' && isGeminiAvailable()) {
    const prompt = `
You are a Fraud Communication AI Agent. Generate a clear, human-friendly explanation for this fraud analysis result.

Transaction: ${JSON.stringify(transaction, null, 2)}
Detection: ${JSON.stringify(detectionResult, null, 2)}
Behavior: ${JSON.stringify(behaviorResult, null, 2)}
Risk Score: ${JSON.stringify(riskResult, null, 2)}
Action Taken: ${JSON.stringify(actionResult, null, 2)}

Write 3–4 sentences explaining what happened, why it was flagged, and what action was taken.
Use simple language a bank customer would understand.

Return ONLY valid JSON (no markdown):
{
  "result": "explanation_generated",
  "explanation": "full explanation paragraph",
  "summary_short": "one-line summary",
  "key_factors": ["factor1", "factor2", "factor3"],
  "score": number,
  "reason": "same as explanation"
}`;
    try {
      return await callGemini(prompt);
    } catch (e) {
      console.warn('Communication Agent: Gemini failed, using template →', e.message);
    }
  }
  return mockExplanation(transaction, detectionResult, behaviorResult, riskResult, actionResult);
};

module.exports = { runCommunicationAgent };
