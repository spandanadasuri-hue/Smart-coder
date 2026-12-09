const algorandService = require('../services/algorandService');
const ALGORAND_CONFIG = require('../config/algorand');

/**
 * Middleware enforcing HTTP 402 Payment Required for premium AI endpoints
 */
async function x402PaymentMiddleware(req, res, next) {
  const paymentHeader = req.headers['x-402-payment'] || req.headers['x-payment-txid'] || req.query.txid;

  if (!paymentHeader) {
    return res.status(402).json({
      status: 402,
      error: 'HTTP 402 Payment Required',
      message: 'Premium AI optimization requires an Algorand x402 micropayment.',
      paymentDetails: {
        amountAlgo: ALGORAND_CONFIG.requiredAmountAlgo,
        amountMicroAlgos: ALGORAND_CONFIG.requiredAmountMicroAlgos,
        network: ALGORAND_CONFIG.network,
        recipientAddress: ALGORAND_CONFIG.merchantAddress,
        headerRequired: 'X-402-Payment'
      },
      instructions: 'Include header X-402-Payment: <txid> or use Auto Pay Demo in the modal to unlock.'
    });
  }

  // Verify transaction ID
  const verification = await algorandService.verifyTransaction(paymentHeader);

  if (verification.verified) {
    req.paymentInfo = verification;
    return next();
  }

  return res.status(402).json({
    status: 402,
    error: 'Payment Verification Failed',
    message: verification.reason || 'Invalid or unconfirmed transaction ID.',
    paymentDetails: {
      amountAlgo: ALGORAND_CONFIG.requiredAmountAlgo,
      network: ALGORAND_CONFIG.network,
      recipientAddress: ALGORAND_CONFIG.merchantAddress
    }
  });
}

module.exports = x402PaymentMiddleware;
