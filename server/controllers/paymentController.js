const algorandService = require('../services/algorandService');
const ALGORAND_CONFIG = require('../config/algorand');

exports.verifyPayment = async (req, res) => {
  try {
    const { txId } = req.body;
    if (!txId) {
      return res.status(400).json({ verified: false, error: 'Transaction ID is required.' });
    }

    const verification = await algorandService.verifyTransaction(txId);
    if (verification.verified) {
      return res.json({
        verified: true,
        txId: verification.txId,
        amount: verification.amount,
        network: ALGORAND_CONFIG.network,
        recipient: ALGORAND_CONFIG.merchantAddress,
        isDemo: verification.isDemo,
        message: 'Algorand x402 Micropayment Verified Successfully.'
      });
    }

    return res.status(400).json({
      verified: false,
      error: 'Payment verification failed.',
      reason: verification.reason
    });
  } catch (err) {
    return res.status(500).json({ verified: false, error: 'Payment service error.', details: err.message });
  }
};
