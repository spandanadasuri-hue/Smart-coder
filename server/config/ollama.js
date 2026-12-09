const OLLAMA_HOST = process.env.OLLAMA_HOST || 'http://localhost:11434';
const DEFAULT_MODEL = process.env.OLLAMA_MODEL || 'phi3';

/**
 * Checks if Ollama service is reachable and retrieves available models.
 */
async function checkOllamaHealth() {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2000);
    
    const response = await fetch(`${OLLAMA_HOST}/api/tags`, {
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (response.ok) {
      const data = await response.json();
      const models = data.models || [];
      const hasPhi3 = models.some(m => m.name.includes('phi3') || m.name.includes('phi-3'));
      return {
        available: true,
        models: models.map(m => m.name),
        hasTargetModel: hasPhi3,
        activeModel: hasPhi3 ? 'phi3' : (models[0]?.name || DEFAULT_MODEL)
      };
    }
  } catch (err) {
    // Ollama not running locally
  }
  
  return {
    available: false,
    models: [],
    hasTargetModel: false,
    activeModel: DEFAULT_MODEL
  };
}

module.exports = {
  OLLAMA_HOST,
  DEFAULT_MODEL,
  checkOllamaHealth
};
