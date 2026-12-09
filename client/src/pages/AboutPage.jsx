import React from 'react';
import { Zap, Cpu, ShieldCheck, Code2, Layers, Globe, Terminal, Sparkles } from 'lucide-react';

export default function AboutPage() {
  const techCards = [
    { title: 'React.js + Vite', category: 'Frontend UI', desc: 'Blazing-fast client rendering with Vite build system and custom glassmorphism styling.', icon: <Code2 className="text-info" size={24} /> },
    { title: 'Monaco Editor', category: 'Code Editor', desc: 'VS Code editing experience with syntax highlighting, line numbers, and diff view.', icon: <Terminal className="text-primary" size={24} /> },
    { title: 'Chart.js', category: 'Data Visualization', desc: 'Interactive Radar and Bar benchmark charts tracking performance gains.', icon: <Sparkles className="text-warning" size={24} /> },
    { title: 'Node.js + Express', category: 'API Backend', desc: 'Scalable REST API server enforcing x402 payment headers.', icon: <Layers className="text-success" size={24} /> },
    { title: 'Ollama SLM', category: 'Local AI Execution', desc: 'Runs Phi-3 Mini small language model locally on host machine.', icon: <Cpu className="text-purple" size={24} style={{ color: '#c084fc' }} /> },
    { title: 'Algorand Testnet', category: 'Web3 Blockchain', desc: 'Instant 0.001 ALGO micropayments for premium AI optimization access.', icon: <ShieldCheck className="text-cyan" size={24} style={{ color: '#00f2fe' }} /> }
  ];

  return (
    <div className="container px-4 py-5">
      <div className="text-center mb-5 col-lg-8 mx-auto">
        <h1 className="fw-extrabold text-white display-4 mb-3">
          Built for Developers. <span className="gradient-text">Powered by AI + Blockchain.</span>
        </h1>
        <p className="text-muted lead fs-5 leading-relaxed">
          Smart Coder bridges local Small Language Models (SLMs) with developer tooling and Web3 micropayments. It empowers developers to analyze, optimize, translate, debug, and secure code locally while protecting premium API compute via Algorand x402 protocol.
        </p>
      </div>

      {/* Tech Cards */}
      <div className="row g-4 mb-5">
        {techCards.map((tech, idx) => (
          <div key={idx} className="col-lg-4 col-md-6">
            <div className="glass-card p-4 h-100">
              <div className="p-3 rounded-3 bg-dark d-inline-block border border-secondary border-opacity-25 mb-3">
                {tech.icon}
              </div>
              <span className="badge bg-secondary bg-opacity-25 text-white-50 d-block w-fit mb-2 small">
                {tech.category}
              </span>
              <h5 className="fw-bold text-white mb-2">{tech.title}</h5>
              <p className="text-muted small mb-0 leading-relaxed">{tech.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Vision Card */}
      <div className="glass-card p-5 text-center col-lg-9 mx-auto border-info border-opacity-30">
        <h4 className="fw-bold text-white mb-3">Why Small Language Models (SLMs) & x402?</h4>
        <p className="text-muted leading-relaxed mb-0">
          Large cloud language models often expose proprietary source code to external servers and incur high recurring API overhead. Small Language Models like <strong>Phi-3 Mini</strong> allow developers to run intelligence locally on device. By pairing local SLM execution with <strong>Algorand x402 micropayments</strong>, Smart Coder introduces a sustainable, pay-per-use model for premium code optimization.
        </p>
      </div>
    </div>
  );
}
