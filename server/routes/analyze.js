/**
 * Analyze Transaction Route
 * POST /api/analyze-transaction
 * GET  /api/transactions
 *
 * Runs all 5 AI agents sequentially and returns a structured result.
 */

const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

const { runDetectionAgent } = require('../agents/detectionAgent');
const { runBehaviorAgent } = require('../agents/behaviorAgent');
const { runRiskAgent } = require('../agents/riskAgent');
const { runActionAgent } = require('../agents/actionAgent');
const { runCommunicationAgent } = require('../agents/communicationAgent');
const { saveTransaction, getRecentTransactions } = require('../models/Transaction');

/**
 * POST /api/analyze-transaction
 * Main fraud analysis endpoint
 */
router.post('/analyze-transaction', async (req, res) => {
  const startTime = Date.now();

  try {
    const transaction = {
      transactionId: req.body.transactionId || `TXN-${uuidv4().slice(0, 8).toUpperCase()}`,
      amount: parseFloat(req.body.amount) || 0,
      currency: req.body.currency || 'INR',
      hour: req.body.hour ?? new Date().getHours(),
      location: req.body.location || { country: 'India', city: 'Mumbai' },
      device: req.body.device || { type: 'mobile', isKnown: true, os: 'Android' },
      transactionsLastHour: parseInt(req.body.transactionsLastHour) || 1,
      avgTransaction: parseFloat(req.body.avgTransaction) || 1000,
      accountAgeDays: parseInt(req.body.accountAgeDays) || 365,
      merchantCategory: req.body.merchantCategory || 'general',
    };

    console.log(`\n🔍 Analyzing transaction ${transaction.transactionId} — ₹${transaction.amount}`);

    // ─── Agent Pipeline ───────────────────────────────────────────────────────

    // Step 1: Detection Agent
    console.log('  [1/5] 🕵️  Detection Agent...');
    const detectionResult = await runDetectionAgent(transaction);

    // Step 2: Behavior Agent
    console.log('  [2/5] 🧠  Behavior Agent...');
    const behaviorResult = await runBehaviorAgent(transaction, detectionResult);

    // Step 3: Risk Scoring Agent
    console.log('  [3/5] 📊  Risk Scoring Agent...');
    const riskResult = await runRiskAgent(transaction, detectionResult, behaviorResult);

    // Step 4: Action Agent
    console.log('  [4/5] ⚡  Action Agent...');
    const actionResult = runActionAgent(riskResult);

    // Step 5: Communication Agent
    console.log('  [5/5] 💬  Communication Agent...');
    const communicationResult = await runCommunicationAgent(
      transaction, detectionResult, behaviorResult, riskResult, actionResult
    );

    const processingTime = Date.now() - startTime;
    console.log(`  ✅ Done in ${processingTime}ms — Action: ${actionResult.action} (Score: ${riskResult.risk_score})\n`);

    // ─── Save to DB ───────────────────────────────────────────────────────────
    const record = await saveTransaction({
      ...transaction,
      detectionResult,
      behaviorResult,
      riskResult,
      actionResult,
      communicationResult,
      riskScore: riskResult.risk_score,
      action: actionResult.action,
      isSuspicious: detectionResult.is_suspicious,
    });

    // ─── Response ─────────────────────────────────────────────────────────────
    res.json({
      success: true,
      transactionId: transaction.transactionId,
      processingTimeMs: processingTime,
      agents: {
        detection: detectionResult,
        behavior: behaviorResult,
        risk: riskResult,
        action: actionResult,
        communication: communicationResult,
      },
      summary: {
        riskScore: riskResult.risk_score,
        riskLevel: riskResult.result,
        action: actionResult.action,
        actionSeverity: actionResult.severity,
        actionMessage: actionResult.message,
        isSuspicious: detectionResult.is_suspicious,
        explanation: communicationResult.explanation,
        keyFactors: communicationResult.key_factors || [],
      },
    });

  } catch (error) {
    console.error('❌ Analysis error:', error);
    res.status(500).json({
      success: false,
      error: 'Analysis failed',
      message: error.message,
    });
  }
});

/**
 * GET /api/transactions
 * Fetch recent transaction history
 */
router.get('/transactions', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const transactions = await getRecentTransactions(limit);
    res.json({ success: true, transactions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

module.exports = router;
