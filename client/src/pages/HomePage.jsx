import React from 'react';
import { Link } from 'react-router-dom';
import {
  Zap,
  Code2,
  ShieldCheck,
  Cpu,
  ArrowRight,
  Sparkles,
  Terminal,
  Activity,
  Layers,
  Database,
  Lock,
  GitBranch,
  FileCode,
  CheckCircle2,
  Share2,
  FileCheck
} from 'lucide-react';

export default function HomePage() {
  const features = [
    { title: 'AI Code Optimization', desc: 'Refactor complex algorithms into optimal O(n) implementations using Phi-3 SLM.', icon: <Zap className="text-warning" size={24} /> },
    { title: 'Code Complexity Analysis', desc: 'Instant breakdown of Big-O time & space complexity, memory footprints, and execution times.', icon: <Activity className="text-info" size={24} /> },
    { title: 'Multi-Language Translator', desc: 'Translate code seamlessly between Python, JS, TS, Rust, Go, Java, and C++.', icon: <Share2 className="text-cyan" size={24} /> },
    { title: 'AI Error Explanation', desc: 'Paste stack traces and exceptions to get instant root cause analysis and corrected code.', icon: <Terminal className="text-danger" size={24} /> },
    { title: 'Automated Bug Detection', desc: 'Proactively identify off-by-one errors, null reference risks, and race conditions.', icon: <Code2 className="text-primary" size={24} /> },
    { title: 'Deep Security Scanner', desc: 'Scan code for SQL injection, hardcoded secrets, unsafe input, and buffer overflow risks.', icon: <ShieldCheck className="text-success" size={24} /> },
    { title: 'Time Complexity Analysis', desc: 'Analyze loop depths, recursive calls, and asymptotic bounds dynamically.', icon: <Activity className="text-info" size={24} /> },
    { title: 'Memory Optimization', desc: 'Reduce RAM usage and garbage collection overhead by eliminating unnecessary object allocations.', icon: <Database className="text-purple" size={24} /> },
    { title: 'Readability Improvement', desc: 'Clean up Spaghetti code into idiomatic, well-structured, maintainable functions.', icon: <FileCode className="text-cyan" size={24} /> },
    { title: 'Automatic Refactoring', desc: 'Transform legacy loops into modern functional pipelines and HashSet lookups.', icon: <Sparkles className="text-warning" size={24} /> },
    { title: 'Documentation Generator', desc: 'Generate complete function signatures, markdown docstrings, and usage examples.', icon: <FileCheck className="text-success" size={24} /> },
    { title: 'Unit Test Suite Generator', desc: 'Auto-generate comprehensive unit tests covering edge cases and large scale inputs.', icon: <CheckCircle2 className="text-primary" size={24} /> },
    { title: 'Repository Structural Analysis', desc: 'Scan GitHub repositories for structural health, duplication, and architectural issues.', icon: <GitBranch className="text-purple" size={24} /> },
    { title: 'x402 Premium Micropayment API', desc: 'Protect high-compute AI endpoints with HTTP 402 payment enforcement on Algorand.', icon: <Lock className="text-info" size={24} /> },
    { title: 'Algorand Testnet Payments', desc: 'Pay 0.001 ALGO micropayments instantly with high throughput & zero friction.', icon: <ShieldCheck className="text-algorand" size={24} /> }
  ];

  return (
    <div className="homepage-wrapper">
      {/* HERO SECTION */}
      <section className="hero-section text-center py-5 position-relative overflow-hidden">
        <div className="container px-4 py-5 position-relative z-1">
          {/* Top Badges */}
          <div className="d-flex justify-content-center flex-wrap gap-3 mb-4">
            <span className="badge-ollama shadow-sm">
              <Cpu size={16} /> Powered by Ollama Phi-3
            </span>
            <span className="badge-algorand shadow-sm">
              <ShieldCheck size={16} /> Secured by Algorand x402
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="display-3 fw-extrabold text-white mb-3 tracking-tight">
            Write Better Code. <br className="d-none d-md-inline" />
            <span className="gradient-text">Optimize Faster. Build Smarter.</span>
          </h1>

          {/* Subtext */}
          <p className="lead text-muted col-lg-8 mx-auto mb-5 leading-relaxed fs-5">
            AI-powered code intelligence using Small Language Models. Analyze, optimize, translate, debug, and secure your code with local AI and Algorand-powered premium optimization.
          </p>

          {/* Hero CTAs */}
          <div className="d-flex justify-content-center flex-wrap gap-3 mb-5">
            <Link to="/optimize" className="btn gradient-btn btn-lg rounded-pill px-5 py-3 fw-bold d-flex align-items-center gap-2">
              <Code2 size={20} />
              <span>Start Coding</span>
            </Link>

            <Link to="/optimize" className="btn btn-outline-info border-info text-info btn-lg rounded-pill px-4 py-3 fw-semibold">
              Try AI Demo
            </Link>

            <Link to="/docs" className="btn btn-outline-secondary border-secondary text-white-50 btn-lg rounded-pill px-4 py-3 fw-semibold">
              View Documentation
            </Link>
          </div>

          {/* HERO VISUAL PIPELINE */}
          <div className="hero-visual-card glass-card p-4 p-md-5 my-4 mx-auto col-lg-10 shadow-lg border-info border-opacity-30 position-relative">
            <div className="d-flex justify-content-between align-items-center mb-4 border-bottom border-secondary border-opacity-25 pb-3">
              <div className="d-flex align-items-center gap-2">
                <span className="rounded-circle bg-danger d-inline-block" style={{ width: 10, height: 10 }}></span>
                <span className="rounded-circle bg-warning d-inline-block" style={{ width: 10, height: 10 }}></span>
                <span className="rounded-circle bg-success d-inline-block" style={{ width: 10, height: 10 }}></span>
                <span className="text-muted small ms-2 font-mono">smart_coder_pipeline.ai</span>
              </div>
              <span className="badge bg-info bg-opacity-25 text-info small">Live Pipeline View</span>
            </div>

            {/* Pipeline Flow Diagram */}
            <div className="row g-4 align-items-center text-start">
              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-secondary border-opacity-50">
                  <span className="text-muted small d-block font-mono mb-1">01. Source Code</span>
                  <pre className="text-danger font-mono mb-0" style={{ fontSize: '0.75rem' }}>
                    {`def find(arr):\n  res=[]\n  for i in arr:\n    for j in arr:`}
                  </pre>
                  <span className="badge bg-danger bg-opacity-25 text-danger small mt-2">O(n²) Bottleneck</span>
                </div>
              </div>

              <div className="col-md-3 text-center">
                <div className="pulse-line my-2">
                  <ArrowRight className="text-info d-none d-md-inline" size={28} />
                </div>
                <div className="p-3 rounded-3 bg-primary bg-opacity-20 border border-primary border-opacity-50">
                  <Cpu className="text-info mb-1" size={24} />
                  <span className="d-block fw-bold text-white small">Phi-3 AI Analysis</span>
                  <span className="text-muted small" style={{ fontSize: '0.7rem' }}>Ollama Local Execution</span>
                </div>
              </div>

              <div className="col-md-3 text-center">
                <div className="pulse-line my-2">
                  <ArrowRight className="text-info d-none d-md-inline" size={28} />
                </div>
                <div className="p-3 rounded-3 bg-cyan bg-opacity-20 border border-cyan border-opacity-50" style={{ background: 'rgba(0, 242, 254, 0.1)' }}>
                  <ShieldCheck className="text-cyan mb-1" size={24} style={{ color: '#00f2fe' }} />
                  <span className="d-block fw-bold text-white small">x402 Micropayment</span>
                  <span className="text-muted small" style={{ fontSize: '0.7rem' }}>0.001 ALGO Verified</span>
                </div>
              </div>

              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-success border-opacity-50">
                  <span className="text-muted small d-block font-mono mb-1">04. Improved Code</span>
                  <pre className="text-success font-mono mb-0" style={{ fontSize: '0.75rem' }}>
                    {`def find(arr):\n  seen=set()\n  return [x for...]`}
                  </pre>
                  <span className="badge bg-success bg-opacity-25 text-success small mt-2">+68% Faster O(n)</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURE SECTION */}
      <section id="features" className="py-5">
        <div className="container px-4">
          <div className="text-center mb-5">
            <h2 className="fw-extrabold text-white display-5">
              Everything You Need to <span className="gradient-text">Write Better Code</span>
            </h2>
            <p className="text-muted col-lg-6 mx-auto">
              Empower your development workflow with high-throughput local AI optimization, static analysis, security scanning, and blockchain verification.
            </p>
          </div>

          <div className="row g-4">
            {features.map((item, idx) => (
              <div key={idx} className="col-lg-4 col-md-6">
                <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                  <div>
                    <div className="p-3 rounded-3 bg-dark d-inline-block border border-secondary border-opacity-25 mb-3">
                      {item.icon}
                    </div>
                    <h5 className="fw-bold text-white mb-2">{item.title}</h5>
                    <p className="text-muted small leading-relaxed mb-0">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-5 bg-dark bg-opacity-50 border-top border-bottom border-secondary border-opacity-25">
        <div className="container px-4 py-4">
          <div className="text-center mb-5">
            <h2 className="fw-extrabold text-white display-5">How Smart Coder Works</h2>
            <p className="text-muted">A seamless 4-step workflow combining Small Language Models & Algorand x402 protocol.</p>
          </div>

          <div className="row g-4">
            {[
              { num: '01', title: 'Write / Paste Code', desc: 'Paste source code in Python, JS, TS, C++, Rust, or Go into Monaco Editor.' },
              { num: '02', title: 'AI Analyzes Bottlenecks', desc: 'Deep static analysis measures time/space complexity, memory footprint, and security risks.' },
              { num: '03', title: 'Optimize & Secure (x402)', desc: 'Pay 0.001 ALGO Testnet micropayment to trigger Ollama Phi-3 premium refactoring.' },
              { num: '04', title: 'Get Better Code', desc: 'Inspect side-by-side diff view, copy optimized code, unit tests, and generated documentation.' }
            ].map((step, idx) => (
              <div key={idx} className="col-lg-3 col-md-6">
                <div className="glass-card p-4 h-100 text-center">
                  <div className="display-4 fw-extrabold gradient-text mb-2">{step.num}</div>
                  <h5 className="fw-bold text-white mb-2">{step.title}</h5>
                  <p className="text-muted small mb-0">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5 p-4 rounded-3 glass-card col-lg-8 mx-auto">
            <p className="text-white-50 mb-0 leading-relaxed fs-6">
              “Smart Coder combines local Small Language Models with developer tooling and blockchain-based micropayments.”
            </p>
          </div>
        </div>
      </section>

      {/* ARCHITECTURE SECTION */}
      <section className="py-5">
        <div className="container px-4">
          <div className="text-center mb-5">
            <h2 className="fw-extrabold text-white display-5">Platform Architecture</h2>
            <p className="text-muted">Decoupled full-stack architecture powered by Express, Ollama, and Algorand SDK.</p>
          </div>

          <div className="glass-card p-5 text-center col-lg-10 mx-auto">
            <div className="row g-4 align-items-center">
              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-primary">
                  <Code2 className="text-primary mb-2" size={28} />
                  <h6 className="fw-bold text-white">React Frontend</h6>
                  <span className="text-muted small">Vite + Monaco + Chart.js</span>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-info">
                  <Layers className="text-info mb-2" size={28} />
                  <h6 className="fw-bold text-white">Node.js + Express</h6>
                  <span className="text-muted small">REST API Gateway</span>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-cyan" style={{ borderColor: '#00f2fe' }}>
                  <Lock className="text-cyan mb-2" size={28} style={{ color: '#00f2fe' }} />
                  <h6 className="fw-bold text-white">x402 Middleware</h6>
                  <span className="text-muted small">Algorand SDK Verification</span>
                </div>
              </div>
              <div className="col-md-3">
                <div className="p-3 rounded-3 bg-dark border border-purple" style={{ borderColor: '#c084fc' }}>
                  <Cpu className="text-purple mb-2" size={28} style={{ color: '#c084fc' }} />
                  <h6 className="fw-bold text-white">Ollama Phi-3</h6>
                  <span className="text-muted small">Local SLM AI Engine</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
