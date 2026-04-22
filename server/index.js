/**
 * FinGuard AI — Main Server Entry Point
 * Starts Express server with MongoDB (optional) and mounts all routes
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const analyzeRouter = require('./routes/analyze');

const app = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ───────────────────────────────────────────────────────────────
app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

// ─── Routes ──────────────────────────────────────────────────────────────────
app.use('/api', analyzeRouter);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'FinGuard AI Server', timestamp: new Date().toISOString() });
});

// ─── Database (optional) ─────────────────────────────────────────────────────
const startServer = async () => {
  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('✅ MongoDB connected');
    } catch (err) {
      console.warn('⚠️  MongoDB connection failed — using in-memory storage:', err.message);
    }
  } else {
    console.log('ℹ️  No MONGODB_URI — using in-memory storage');
  }

  app.listen(PORT, () => {
    console.log(`🚀 FinGuard AI Server running on http://localhost:${PORT}`);
    console.log(`🤖 AI Mode: ${process.env.USE_REAL_AI === 'true' ? 'Gemini AI' : 'Smart Mock Agents'}`);
  });
};

startServer();
