import React from 'react';
import { Languages, ArrowRight, Copy, Check } from 'lucide-react';

export default function TranslatorPanel({ translateData }) {
  const [copied, setCopied] = React.useState(false);

  if (!translateData) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(translateData.translatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary border-opacity-25 pb-3">
        <h5 className="fw-bold mb-0 text-white d-flex align-items-center gap-2">
          <Languages size={20} className="text-cyan" style={{ color: '#38bdf8' }} /> Code Translation Result
        </h5>
        <div className="d-flex align-items-center gap-2">
          <span className="badge bg-secondary bg-opacity-50 text-white px-3 py-1 rounded-pill">
            {translateData.fromLang} <ArrowRight size={12} /> {translateData.toLang}
          </span>
          <button className="btn btn-sm btn-outline-info rounded-pill px-3" onClick={handleCopy}>
            {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Code Display */}
      <pre className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25 text-white font-mono small mb-3 overflow-x-auto">
        <code>{translateData.translatedCode}</code>
      </pre>

      {/* AI Language Difference Explanation */}
      {translateData.notes && (
        <div className="p-3 rounded-3 bg-primary bg-opacity-10 border border-primary border-opacity-30">
          <h6 className="text-info fw-semibold mb-1 small">AI Translation Commentary</h6>
          <p className="text-muted small mb-0">{translateData.notes}</p>
        </div>
      )}
    </div>
  );
}
