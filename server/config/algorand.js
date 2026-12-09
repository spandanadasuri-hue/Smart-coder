// Algorand Testnet Config & Constants
const ALGORAND_CONFIG = {
  network: 'Algorand Testnet',
  algodServer: 'https://testnet-api.algonode.cloud',
  indexerServer: 'https://testnet-idx.algonode.cloud',
  port: 443,
  token: '',
  // Merchant address to receive x402 micropayments
  merchantAddress: 'SMARTCODERX402RECEIVERTESTNETADDRESS77777777777777777777777',
  requiredAmountMicroAlgos: 1000, // 0.001 ALGO = 1000 microAlgos
  requiredAmountAlgo: 0.001
};

module.exports = ALGORAND_CONFIG;
