const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  allowedHeaders: ['Content-Type', 'X-402-Payment', 'X-Payment-Txid', 'Authorization'],
  exposedHeaders: ['X-402-Payment', 'X-Payment-Txid']
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// API Routes
app.use('/api', apiRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    name: 'Smart Coder API Engine',
    status: 'online',
    description: 'AI-Powered Code Intelligence Platform with Ollama Phi-3 & Algorand x402 Micropayments',
    health: '/api/health'
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message || 'An unexpected error occurred on the API server.'
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`\n==================================================`);
  console.log(`⚡ Smart Coder API Server running on port ${PORT}`);
  console.log(`🔗 API Base: http://localhost:${PORT}/api`);
  console.log(`🔒 x402 Micropayment: 0.001 ALGO (Algorand Testnet)`);
  console.log(`==================================================\n`);
});
