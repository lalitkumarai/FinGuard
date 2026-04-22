/**
 * Action Agent
 * Decides final action based on risk score.
 * Rule-based (no LLM needed for deterministic decisions).
 *
 * Score 0–39   → ALLOW
 * Score 40–79  → VERIFY (2FA / challenge)
 * Score 80–100 → BLOCK
 */

/**
 * Run the Action Agent
 * @param {object} riskResult - Risk scoring agent output
 * @returns {object} Action decision
 */
const runActionAgent = (riskResult) => {
  const score = riskResult.risk_score || riskResult.score || 0;

  let action, severity, color, icon, message;

  if (score >= 80) {
    action = 'BLOCK';
    severity = 'critical';
    color = '#ef4444';
    icon = '🚫';
    message = 'Transaction has been BLOCKED due to critical fraud risk. Card temporarily suspended.';
  } else if (score >= 40) {
    action = 'VERIFY';
    severity = 'warning';
    color = '#f59e0b';
    icon = '⚠️';
    message = 'Transaction requires additional VERIFICATION. OTP sent to registered mobile number.';
  } else {
    action = 'ALLOW';
    severity = 'safe';
    color = '#10b981';
    icon = '✅';
    message = 'Transaction APPROVED. No significant fraud signals detected.';
  }

  return {
    result: action,
    action,
    severity,
    color,
    icon,
    message,
    risk_score: score,
    reason: `Risk score ${score}/100 triggers ${action} protocol.`,
    score,
  };
};

module.exports = { runActionAgent };
