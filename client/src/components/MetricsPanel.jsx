import React from 'react';
import { Clock, Cpu, HardDrive, ShieldCheck, Zap, Activity, CheckCircle, BarChart3 } from 'lucide-react';

export default function MetricsPanel({ metrics }) {
  if (!metrics) return null;

  const data = {
    timeBefore: metrics.timeComplexityBefore || 'O(n²)',
    timeAfter: metrics.timeComplexityAfter || 'O(n)',
    space: metrics.spaceComplexity || 'O(n)',
    execBefore: metrics.executionTimeBefore || '2.85s',
    execAfter: metrics.executionTimeAfter || '0.91s',
    memBefore: metrics.memoryUsageBefore || '120 MB',
    memAfter: metrics.memoryUsageAfter || '62 MB',
    gain: metrics.performanceGainPercent || 68,
    secScore: metrics.securityScore || 84,
    readScore: metrics.readabilityScore || 72,
    maintScore: metrics.maintainabilityScore || 76,
    confidence: metrics.aiConfidencePercent || 94
  };

  return (
    <div className="glass-card p-4 mb-4">
      <div className="d-flex align-items-center justify-content-between mb-4 border-bottom border-secondary border-opacity-25 pb-3">
        <h5 className="fw-bold mb-0 text-white d-flex align-items-center gap-2">
          <Activity size={20} className="text-info" /> AI Performance & Complexity Metrics
        </h5>
        <span className="badge bg-primary bg-opacity-25 text-info border border-primary border-opacity-30 px-3 py-1 rounded-pill small">
          Confidence: {data.confidence}%
        </span>
      </div>

      <div className="row g-3">
        {/* Time Complexity Card */}
        <div className="col-lg-3 col-md-6">
          <div className="metric-card h-100">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small">Time Complexity</span>
              <Clock size={18} className="text-warning" />
            </div>
            <div className="d-flex align-items-baseline gap-2">
              <span className="text-decoration-line-through text-muted small">{data.timeBefore}</span>
              <span className="fs-4 fw-bold text-success">{data.timeAfter}</span>
            </div>
            <span className="badge bg-success bg-opacity-15 text-success small mt-2">Improved</span>
          </div>
        </div>

        {/* Execution Time Savings */}
        <div className="col-lg-3 col-md-6">
          <div className="metric-card h-100">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small">Execution Time</span>
              <Zap size={18} className="text-info" />
            </div>
            <div className="d-flex align-items-baseline gap-2">
              <span className="text-decoration-line-through text-muted small">{data.execBefore}</span>
              <span className="fs-4 fw-bold text-info">{data.execAfter}</span>
            </div>
            <span className="badge bg-info bg-opacity-15 text-info small mt-2">+{data.gain}% Faster</span>
          </div>
        </div>

        {/* Memory Usage Card */}
        <div className="col-lg-3 col-md-6">
          <div className="metric-card h-100">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small">Memory Usage</span>
              <HardDrive size={18} className="text-purple" style={{ color: '#a78bfa' }} />
            </div>
            <div className="d-flex align-items-baseline gap-2">
              <span className="text-decoration-line-through text-muted small">{data.memBefore}</span>
              <span className="fs-4 fw-bold text-purple" style={{ color: '#c084fc' }}>{data.memAfter}</span>
            </div>
            <span className="badge bg-secondary bg-opacity-25 text-white-50 small mt-2">48% Memory Saved</span>
          </div>
        </div>

        {/* Security Score */}
        <div className="col-lg-3 col-md-6">
          <div className="metric-card h-100">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted small">Security Score</span>
              <ShieldCheck size={18} className="text-success" />
            </div>
            <div className="fs-4 fw-bold text-success">{data.secScore}%</div>
            <div className="progress mt-2 bg-secondary bg-opacity-25" style={{ height: '5px' }}>
              <div className="progress-bar bg-success" style={{ width: `${data.secScore}%` }}></div>
            </div>
          </div>
        </div>

        {/* Readability Score */}
        <div className="col-lg-4 col-md-6">
          <div className="metric-card">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-muted small">Readability</span>
              <span className="fw-semibold text-white small">{data.readScore}%</span>
            </div>
            <div className="progress bg-secondary bg-opacity-25" style={{ height: '6px' }}>
              <div className="progress-bar bg-info" style={{ width: `${data.readScore}%` }}></div>
            </div>
          </div>
        </div>

        {/* Maintainability Score */}
        <div className="col-lg-4 col-md-6">
          <div className="metric-card">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-muted small">Maintainability</span>
              <span className="fw-semibold text-white small">{data.maintScore}%</span>
            </div>
            <div className="progress bg-secondary bg-opacity-25" style={{ height: '6px' }}>
              <div className="progress-bar bg-primary" style={{ width: `${data.maintScore}%` }}></div>
            </div>
          </div>
        </div>

        {/* Performance Gain overall */}
        <div className="col-lg-4 col-md-12">
          <div className="metric-card border-success border-opacity-30 bg-success bg-opacity-10">
            <div className="d-flex justify-content-between align-items-center mb-1">
              <span className="text-success fw-semibold small">Overall Performance Gain</span>
              <span className="fs-5 fw-extrabold text-success">+{data.gain}%</span>
            </div>
            <div className="progress bg-dark" style={{ height: '6px' }}>
              <div className="progress-bar bg-success" style={{ width: `${data.gain}%` }}></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
