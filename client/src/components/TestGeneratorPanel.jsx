import React, { useState } from 'react';
import { TestTube2, CheckCircle2, Copy, Check } from 'lucide-react';

export default function TestGeneratorPanel({ testData }) {
  const [copied, setCopied] = useState(false);

  if (!testData) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(testData.testCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center justify-content-between mb-3 border-bottom border-secondary border-opacity-25 pb-3">
        <div>
          <h5 className="fw-bold mb-1 text-white d-flex align-items-center gap-2">
            <TestTube2 size={20} className="text-info" /> Generated AI Unit Test Suite
          </h5>
          <p className="text-muted small mb-0">Automated coverage for edge cases, null checks & boundary limits</p>
        </div>
        <button className="btn btn-sm btn-outline-info rounded-pill px-3" onClick={handleCopy}>
          {copied ? <Check size={14} /> : <Copy size={14} />} {copied ? 'Copied Suite' : 'Copy Tests'}
        </button>
      </div>

      {/* Test Cases Checklist */}
      <div className="d-flex flex-wrap gap-2 mb-3">
        {testData.cases?.map((c, i) => (
          <span key={i} className="badge bg-success bg-opacity-15 text-success border border-success border-opacity-30 px-3 py-2 rounded-pill small d-flex align-items-center gap-1">
            <CheckCircle2 size={14} /> {c.name}
          </span>
        ))}
      </div>

      {/* Generated Test Code */}
      <pre className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25 text-success font-mono small mb-0 overflow-x-auto">
        <code>{testData.testCode}</code>
      </pre>
    </div>
  );
}
