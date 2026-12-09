import React, { useState } from 'react';
import { GitBranch, Search, Loader2, FileCode, Bug, ShieldAlert, Cpu, CheckCircle2, ArrowRight } from 'lucide-react';
import { analyzeRepository } from '../services/api';

export default function RepositoryPage() {
  const [repoUrl, setRepoUrl] = useState('https://github.com/smart-coder/demo-repo');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!repoUrl) return;
    setLoading(true);

    try {
      const data = await analyzeRepository(repoUrl);
      setResults(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container px-4 py-5">
      <div className="text-center mb-5 col-lg-8 mx-auto">
        <div className="d-inline-flex align-items-center gap-2 badge-ollama mb-3">
          <GitBranch size={16} /> Repository Scanner
        </div>
        <h1 className="fw-extrabold text-white display-4 mb-3">
          AI Repository <span className="gradient-text">Structural Analysis</span>
        </h1>
        <p className="text-muted lead fs-6">
          Paste any public GitHub URL to evaluate code duplication, algorithmic bottlenecks, security vulnerabilities, and repository architectural score.
        </p>
      </div>

      {/* Input Form */}
      <div className="glass-card p-4 col-lg-8 mx-auto mb-5">
        <form onSubmit={handleAnalyze} className="d-flex flex-column flex-md-row gap-3">
          <div className="input-group">
            <span className="input-group-text bg-dark border-secondary text-muted">
              <GitBranch size={18} />
            </span>
            <input
              type="url"
              className="form-control bg-dark text-white border-secondary small"
              placeholder="https://github.com/username/repository"
              value={repoUrl}
              onChange={(e) => setRepoUrl(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            className="btn gradient-btn px-4 py-2 fw-semibold d-flex align-items-center justify-content-center gap-2 text-nowrap"
            disabled={loading}
          >
            {loading ? <Loader2 size={18} className="animate-spin" /> : <Search size={18} />}
            <span>Analyze Repository</span>
          </button>
        </form>
      </div>

      {/* Demo Analysis Results */}
      {results && (
        <div className="col-lg-10 mx-auto">
          {/* Top Summary Stats */}
          <div className="row g-3 mb-4">
            <div className="col-md-3 col-6">
              <div className="glass-card p-3 text-center">
                <span className="text-muted small d-block mb-1">Files Analyzed</span>
                <span className="fs-3 fw-bold text-white">{results.filesAnalyzed}</span>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="glass-card p-3 text-center">
                <span className="text-muted small d-block mb-1">Functions Detected</span>
                <span className="fs-3 fw-bold text-info">{results.functionsDetected}</span>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="glass-card p-3 text-center">
                <span className="text-muted small d-block mb-1">Potential Bugs</span>
                <span className="fs-3 fw-bold text-warning">{results.potentialBugs}</span>
              </div>
            </div>

            <div className="col-md-3 col-6">
              <div className="glass-card p-3 text-center">
                <span className="text-muted small d-block mb-1">Code Duplication</span>
                <span className="fs-3 fw-bold text-danger">{results.codeDuplicationPercent}%</span>
              </div>
            </div>
          </div>

          {/* Detailed Recommendations & Duplications */}
          <div className="row g-4">
            {/* Optimization Opportunities */}
            <div className="col-lg-7">
              <div className="glass-card p-4 h-100">
                <h5 className="fw-bold text-white mb-3 d-flex align-items-center gap-2 border-bottom border-secondary border-opacity-25 pb-3">
                  <Cpu size={20} className="text-info" /> AI Optimization Suggestions
                </h5>

                <div className="d-flex flex-column gap-3">
                  {results.suggestedOptimizations?.map((opt, i) => (
                    <div key={i} className="p-3 rounded-3 bg-dark border border-secondary border-opacity-25">
                      <div className="d-flex justify-content-between align-items-center mb-1">
                        <span className="font-mono text-info small fw-bold">{opt.file}</span>
                        <span className="badge bg-success bg-opacity-25 text-success">{opt.gain}</span>
                      </div>
                      <p className="text-muted small mb-0">Issue: {opt.issue}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Overall Repository Health */}
            <div className="col-lg-5">
              <div className="glass-card p-4 h-100 text-center d-flex flex-column justify-content-center">
                <span className="text-muted small d-block mb-1">Repository Health Score</span>
                <div className="display-2 fw-extrabold gradient-text my-2">{results.overallHealth}</div>
                <span className="badge bg-primary bg-opacity-25 text-info border border-primary border-opacity-30 mx-auto px-3 py-1 rounded-pill mb-3">
                  Architecture Score: {results.complexityScore}
                </span>
                <p className="text-muted small mb-0">
                  Calculated based on Big-O algorithmic bounds, security checks, and code reuse standards.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
