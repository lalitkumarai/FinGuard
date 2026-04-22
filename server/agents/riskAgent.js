/**
 * Risk Scoring Agent
 * Combines Detection + Behavior results into a final risk score (0–100).
 * Applies weighted formula: 60% detection + 40% behavior.
 */

const { callGemini, isGeminiAvailable } = require('../utils/geminiClient');

/**
 * Weighted risk score calculation
 */
const mockRiskScore = (detectionResult, behaviorResult) => {
  const dScore = detectionResult.score || detectionResult.confidence_score || 0;
  const bScore = behaviorResult.score || behaviorResult.behavior_score || 0;

  // Weighted combination
  let riskScore = Math.round((dScore * 0.6) + (bScore * 0.4));

  // Boost if both agents agree on high risk
  if (dScore >= 70 && bScore >= 70) riskScore = Math.min(riskScore + 10, 100);

  // Reduce if both agree it's low risk
  if (dScore <= 20 && bScore <= 20) riskScore = Math.max(riskScore - 5, 0);

  riskScore = Math.max(0, Math.min(100, riskScore));

  return {
    result: riskScore >= 80 ? 'high_risk' : riskScore >= 40 ? 'medium_risk' : 'low_risk',
    risk_score: riskScore,
    detection_contribution: Math.round(dScore * 0.6),
    behavior_contribution: Math.round(bScore * 0.4),
    reason: `Risk score ${riskScore}/100. Detection weight: ${Math.round(dScore * 0.6)}, Behavior weight: ${Math.round(bScore * 0.4)}.`,
    score: riskScore,
  };
};

/**
 * Run the Risk Scoring Agent
 */
const runRiskAgent = async (transaction, detectionResult, behaviorResult) => {
  if (process.env.USE_REAL_AI === 'true' && isGeminiAvailable()) {
    const prompt = `
You are a Risk Scoring AI Agent. Assign a final risk score (0–100) based on these results.

Transaction: ${JSON.stringify(transaction, null, 2)}
Detection Result: ${JSON.stringify(detectionResult, null, 2)}
Behavior Result: ${JSON.stringify(behaviorResult, null, 2)}

Rules:
- High anomaly + suspicious = 80+
- Medium signals = 40–79
- Low signals = below 40

Return ONLY valid JSON (no markdown):
{
  "result": "high_risk" or "medium_risk" or "low_risk",
  "risk_score": number (0-100),
  "detection_contribution": number,
  "behavior_contribution": number,
  "reason": "brief explanation",
  "score": number (0-100)
}`;
    try {
      return await callGemini(prompt);
    } catch (e) {
      console.warn('Risk Agent: Gemini failed, using mock →', e.message);
    }
  }
  return mockRiskScore(detectionResult, behaviorResult);
};

module.exports = { runRiskAgent };
