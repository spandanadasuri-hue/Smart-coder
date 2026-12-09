import React from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, Info, Lock } from 'lucide-react';

export default function SecurityScanPanel({ scanData }) {
  if (!scanData) return null;

  const score = scanData.overallScore || 84;
  const vulnerabilities = scanData.vulnerabilities || [];

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center justify-content-between mb-4 border-bottom border-secondary border-opacity-25 pb-3">
        <div>
          <h5 className="fw-bold mb-1 text-white d-flex align-items-center gap-2">
            <ShieldCheck size={22} className="text-success" /> AI Security Scan Report
          </h5>
          <p className="text-muted small mb-0">Scanned for OWASP Top 10 vulnerabilities & insecure patterns</p>
        </div>
        <div className="text-end">
          <span className="fs-3 fw-extrabold text-success">{score}%</span>
          <span className="text-muted small d-block">Security Rating</span>
        </div>
      </div>

      <div className="table-responsive">
        <table className="table table-dark table-hover align-middle border-secondary border-opacity-25 mb-0">
          <thead>
            <tr className="text-muted small">
              <th>Category</th>
              <th>Status</th>
              <th>Severity</th>
              <th>Description</th>
              <th>Action / Fix</th>
            </tr>
          </thead>
          <tbody>
            {vulnerabilities.map((item, index) => (
              <tr key={index}>
                <td className="fw-semibold text-white">
                  <div className="d-flex align-items-center gap-2">
                    {item.status === 'PASSED' ? (
                      <CheckCircle size={16} className="text-success" />
                    ) : (
                      <AlertTriangle size={16} className="text-warning" />
                    )}
                    <span>{item.category}</span>
                  </div>
                </td>
                <td>
                  {item.status === 'PASSED' ? (
                    <span className="badge bg-success bg-opacity-25 text-success border border-success border-opacity-30">
                      Passed
                    </span>
                  ) : (
                    <span className="badge bg-warning bg-opacity-25 text-warning border border-warning border-opacity-30">
                      Warning
                    </span>
                  )}
                </td>
                <td>
                  <span className={`badge ${item.severity === 'High' ? 'bg-danger' : item.severity === 'Medium' ? 'bg-warning text-dark' : 'bg-secondary'} bg-opacity-25`}>
                    {item.severity}
                  </span>
                </td>
                <td className="small text-muted" style={{ maxWidth: '300px' }}>
                  {item.description}
                  {item.affectedLine && (
                    <span className="d-block text-warning small mt-1">Line {item.affectedLine}</span>
                  )}
                </td>
                <td className="small">
                  {item.recommendedFix ? (
                    <span className="text-info">{item.recommendedFix}</span>
                  ) : (
                    <span className="text-muted">No action required</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
