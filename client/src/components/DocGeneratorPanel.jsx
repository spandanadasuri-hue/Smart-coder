import React from 'react';
import { FileText, Copy, Check, Code, BookOpen } from 'lucide-react';

export default function DocGeneratorPanel({ docData }) {
  const [copied, setCopied] = React.useState(false);

  if (!docData) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(docData.docstring);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary border-opacity-25 pb-3">
        <h5 className="fw-bold mb-0 text-white d-flex align-items-center gap-2">
          <BookOpen size={20} className="text-purple" style={{ color: '#c084fc' }} /> AI Generated Documentation
        </h5>
        <button className="btn btn-sm btn-outline-info rounded-pill px-3" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied' : 'Copy Docstring'}
        </button>
      </div>

      <div className="row g-4 mb-3">
        <div className="col-md-6">
          <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25">
            <span className="text-muted small d-block mb-1">Function Name</span>
            <span className="fw-bold text-info font-mono">{docData.functionName}</span>
          </div>
        </div>
        <div className="col-md-6">
          <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25">
            <span className="text-muted small d-block mb-1">Description</span>
            <span className="text-white small">{docData.description}</span>
          </div>
        </div>
      </div>

      {/* Generated Docstring */}
      <h6 className="text-white-50 small mb-2">Formatted Markdown Docstring</h6>
      <pre className="p-3 rounded-3 bg-dark border border-purple border-opacity-30 text-purple font-mono small mb-0 overflow-x-auto" style={{ color: '#e9d5ff' }}>
        <code>{docData.docstring}</code>
      </pre>
    </div>
  );
}
