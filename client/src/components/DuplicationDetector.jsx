import React from 'react';
import { CopyCheck, AlertCircle, ArrowRight } from 'lucide-react';

export default function DuplicationDetector({ duplications }) {
  if (!duplications || duplications.length === 0) return null;

  return (
    <div className="glass-card p-4 mb-4">
      <h5 className="fw-bold mb-3 text-white d-flex align-items-center gap-2 border-bottom border-secondary border-opacity-25 pb-3">
        <CopyCheck size={20} className="text-warning" /> Code Duplication Analysis
      </h5>

      <div className="d-flex flex-column gap-3">
        {duplications.map((item, idx) => (
          <div key={idx} className="p-3 rounded-3 bg-dark border border-warning border-opacity-30">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <span className="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-40">
                Similarity: {item.similarity}
              </span>
              <span className="text-muted small">Duplicate Block #{idx + 1}</span>
            </div>

            <div className="row g-2 mb-2 font-mono small">
              <div className="col-md-6 text-white-50">
                Block #1: <span className="text-info">{item.fileA}</span>
              </div>
              <div className="col-md-6 text-white-50">
                Block #2: <span className="text-info">{item.fileB}</span>
              </div>
            </div>

            <div className="p-2 rounded bg-secondary bg-opacity-25 text-warning small d-flex align-items-center gap-2">
              <AlertCircle size={14} /> Refactoring Tip: {item.recommendation}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
