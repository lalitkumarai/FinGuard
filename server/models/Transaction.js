/**
 * Transaction Model (Mongoose)
 * Stores analyzed transactions in MongoDB when available.
 * Falls back to in-memory array when MongoDB is not connected.
 */

const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  transactionId: { type: String, required: true, unique: true },
  amount: Number,
  currency: { type: String, default: 'INR' },
  hour: Number,
  location: {
    country: String,
    city: String,
  },
  device: {
    type: String,
    isKnown: Boolean,
    os: String,
  },
  transactionsLastHour: Number,
  avgTransaction: Number,
  accountAgeDays: Number,
  merchantCategory: String,

  // Agent outputs
  detectionResult: Object,
  behaviorResult: Object,
  riskResult: Object,
  actionResult: Object,
  communicationResult: Object,

  // Final summary
  riskScore: Number,
  action: { type: String, enum: ['ALLOW', 'VERIFY', 'BLOCK'] },
  isSuspicious: Boolean,

  createdAt: { type: Date, default: Date.now },
});

// In-memory store fallback (when MongoDB is not connected)
const memoryStore = [];

const Transaction = mongoose.model('Transaction', transactionSchema);

/**
 * Save transaction to MongoDB or in-memory store
 */
const saveTransaction = async (data) => {
  if (mongoose.connection.readyState === 1) {
    // MongoDB is connected
    const tx = new Transaction(data);
    return await tx.save();
  } else {
    // Use in-memory store
    const record = { ...data, _id: data.transactionId, createdAt: new Date() };
    memoryStore.unshift(record);
    if (memoryStore.length > 100) memoryStore.pop(); // Keep last 100
    return record;
  }
};

/**
 * Get recent transactions
 */
const getRecentTransactions = async (limit = 20) => {
  if (mongoose.connection.readyState === 1) {
    return await Transaction.find().sort({ createdAt: -1 }).limit(limit).lean();
  }
  return memoryStore.slice(0, limit);
};

module.exports = { Transaction, saveTransaction, getRecentTransactions };
