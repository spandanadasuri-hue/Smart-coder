const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const paymentController = require('../controllers/paymentController');
const x402PaymentMiddleware = require('../middlewares/x402Payment');
const { checkOllamaHealth } = require('../config/ollama');
const ALGORAND_CONFIG = require('../config/algorand');

// Health endpoint
router.get('/health', async (req, res) => {
  const ollamaHealth = await checkOllamaHealth();
  res.json({
    status: 'online',
    service: 'Smart Coder AI API Engine',
    version: '1.0.0',
    ollama: ollamaHealth,
    blockchain: {
      network: ALGORAND_CONFIG.network,
      micropaymentPrice: `${ALGORAND_CONFIG.requiredAmountAlgo} ALGO`,
      protocol: 'x402 Micropayment'
    },
    timestamp: new Date().toISOString()
  });
});

// Languages supported
router.get('/languages', (req, res) => {
  res.json({
    languages: [
      { id: 'python', name: 'Python', extension: '.py' },
      { id: 'javascript', name: 'JavaScript', extension: '.js' },
      { id: 'typescript', name: 'TypeScript', extension: '.ts' },
      { id: 'java', name: 'Java', extension: '.java' },
      { id: 'cpp', name: 'C++', extension: '.cpp' },
      { id: 'go', name: 'Go', extension: '.go' },
      { id: 'rust', name: 'Rust', extension: '.rs' }
    ]
  });
});

// Free AI Features
router.post('/execute', aiController.executeCode);
router.post('/run', aiController.executeCode);
router.post('/analyze', aiController.analyze);
router.post('/translate', aiController.translate);
router.post('/explain-error', aiController.explainError);
router.post('/security-scan', aiController.securityScan);
router.post('/generate-tests', aiController.generateTests);
router.post('/generate-docs', aiController.generateDocs);
router.post('/repository/analyze', aiController.analyzeRepository);

// Premium AI Feature (Enforced with x402 Micropayment Middleware)
router.post('/optimize', x402PaymentMiddleware, aiController.optimize);

// Payment Verification Endpoint
router.post('/payment/verify', paymentController.verifyPayment);

module.exports = router;
