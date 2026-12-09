import axios from 'axios';

// Set VITE_API_URL at build time to point at a hosted backend (defaults to same-origin /api)
const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json'
  }
});

/**
 * Health check endpoint
 */
export const checkApiHealth = async () => {
  try {
    const res = await api.get('/health');
    return res.data;
  } catch (err) {
    return { status: 'offline', ollama: { available: false } };
  }
};

/**
 * Execute code on backend
 */
export const executeCode = async (code, language) => {
  const res = await api.post('/execute', { code, language });
  return res.data;
};

/**
 * Analyze code
 */
export const analyzeCode = async (code, language) => {
  const res = await api.post('/analyze', { code, language });
  return res.data;
};

/**
 * Optimize code (Supports x402 header)
 */
export const optimizeCode = async (code, language, txId = null) => {
  const headers = {};
  if (txId) {
    headers['X-402-Payment'] = txId;
  }

  try {
    const res = await api.post('/optimize', { code, language }, { headers });
    return { success: true, data: res.data };
  } catch (err) {
    if (err.response && err.response.status === 402) {
      return {
        paymentRequired: true,
        details: err.response.data
      };
    }
    throw err;
  }
};

/**
 * Translate code
 */
export const translateCode = async (code, fromLang, toLang) => {
  const res = await api.post('/translate', { code, fromLang, toLang });
  return res.data;
};

/**
 * Explain error
 */
export const explainError = async (code, errorText) => {
  const res = await api.post('/explain-error', { code, errorText });
  return res.data;
};

/**
 * Security scan
 */
export const securityScan = async (code, language) => {
  const res = await api.post('/security-scan', { code, language });
  return res.data;
};

/**
 * Generate unit tests
 */
export const generateTests = async (code, language) => {
  const res = await api.post('/generate-tests', { code, language });
  return res.data;
};

/**
 * Generate documentation
 */
export const generateDocs = async (code, language) => {
  const res = await api.post('/generate-docs', { code, language });
  return res.data;
};

/**
 * Repository analysis
 */
export const analyzeRepository = async (repoUrl) => {
  const res = await api.post('/repository/analyze', { repoUrl });
  return res.data;
};

/**
 * Verify payment
 */
export const verifyPayment = async (txId) => {
  const res = await api.post('/payment/verify', { txId });
  return res.data;
};
