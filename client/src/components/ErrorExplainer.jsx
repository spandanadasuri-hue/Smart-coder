import React from 'react';
import { AlertOctagon, HelpCircle, CheckCircle2, Code2, ArrowRight } from 'lucide-react';

export default function ErrorExplainer({ errorData }) {
  if (!errorData) return null;

  return (
    <div className="glass-card p-4 mb-4 border-danger border-opacity-30">
      <div className="d-flex align-items-center gap-2 mb-3 pb-3 border-bottom border-secondary border-opacity-25">
        <AlertOctagon size={24} className="text-danger" />
        <div>
          <span className="badge bg-danger bg-opacity-25 text-danger border border-danger border-opacity-50 me-2">
            ERROR DETECTED
          </span>
          <h5 className="fw-bold mb-0 text-white d-inline-block">{errorData.errorType}</h5>
        </div>
      </div>

      <div className="row g-4">
        {/* Why did this happen? */}
        <div className="col-md-6">
          <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25 h-100">
            <h6 className="text-warning fw-semibold d-flex align-items-center gap-2 mb-2">
              <HelpCircle size={18} /> Why did this happen?
            </h6>
            <p className="text-muted small mb-0 leading-relaxed">
              {errorData.whyHappened}
            </p>
          </div>
        </div>

        {/* How to fix it? */}
        <div className="col-md-6">
          <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25 h-100">
            <h6 className="text-success fw-semibold d-flex align-items-center gap-2 mb-2">
              <CheckCircle2 size={18} /> How to fix it?
            </h6>
            <p className="text-muted small mb-0 leading-relaxed">
              {errorData.howToFix}
            </p>
          </div>
        </div>

        {/* Corrected Code Snippet */}
        <div className="col-12">
          <h6 className="text-info fw-semibold d-flex align-items-center gap-2 mb-2">
            <Code2 size={18} /> AI Corrected Code Solution
          </h6>
          <pre className="p-3 rounded-3 bg-dark border border-info border-opacity-30 text-info font-mono small mb-0 overflow-x-auto">
            <code>{errorData.correctedCode}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
