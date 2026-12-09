const aiService = require('../services/aiService');
const executionService = require('../services/executionService');

exports.executeCode = async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Code input is required for execution.' });
    }
    const result = await executionService.executeCode(code, language || 'python');
    return res.json(result);
  } catch (err) {
    return res.status(500).json({
      success: false,
      stdout: '',
      stderr: 'Server error during code execution: ' + err.message,
      exitCode: 1,
      executionTimeMs: 0,
      language: req.body.language || 'python'
    });
  }
};

exports.analyze = async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Invalid code input. Code string is required.' });
    }
    const result = await aiService.analyzeCode(code, language || 'python');
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Server unavailable or analysis engine error.', details: err.message });
  }
};

exports.optimize = async (req, res) => {
  try {
    const { code, language } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Invalid code input. Code string is required.' });
    }
    const result = await aiService.optimizeCode(code, language || 'python');
    // Attach payment info from middleware if available
    if (req.paymentInfo) {
      result.paymentVerified = true;
      result.paymentDetails = req.paymentInfo;
    }
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Server unavailable or optimization engine error.', details: err.message });
  }
};

exports.translate = async (req, res) => {
  try {
    const { code, fromLang, toLang } = req.body;
    if (!code) {
      return res.status(400).json({ error: 'Invalid code input.' });
    }
    const result = await aiService.translateCode(code, fromLang || 'python', toLang || 'javascript');
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Translation engine error.', details: err.message });
  }
};

exports.explainError = async (req, res) => {
  try {
    const { code, errorText } = req.body;
    const result = await aiService.explainError(code, errorText);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Error explainer failed.', details: err.message });
  }
};

exports.securityScan = async (req, res) => {
  try {
    const { code, language } = req.body;
    const result = await aiService.securityScan(code, language);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Security scanner failed.', details: err.message });
  }
};

exports.generateTests = async (req, res) => {
  try {
    const { code, language } = req.body;
    const result = await aiService.generateTests(code, language);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Test generator failed.', details: err.message });
  }
};

exports.generateDocs = async (req, res) => {
  try {
    const { code, language } = req.body;
    const result = await aiService.generateDocs(code, language);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Doc generator failed.', details: err.message });
  }
};

exports.analyzeRepository = async (req, res) => {
  try {
    const { repoUrl } = req.body;
    if (!repoUrl) {
      return res.status(400).json({ error: 'GitHub Repository URL is required.' });
    }
    const result = await aiService.analyzeRepository(repoUrl);
    return res.json(result);
  } catch (err) {
    return res.status(500).json({ error: 'Unable to analyze repository.', details: err.message });
  }
};
