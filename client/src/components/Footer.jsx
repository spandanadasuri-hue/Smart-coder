import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Cpu, Code, Layers } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer border-top border-secondary border-opacity-25 pt-5 pb-4 mt-5 bg-dark text-white-50">
      <div className="container px-4">
        <div className="row g-4 mb-5">
          {/* Brand Info */}
          <div className="col-lg-4 col-md-6">
            <div className="d-flex align-items-center gap-2 mb-3">
              <Zap className="text-info" size={24} />
              <span className="fs-4 fw-bold gradient-text">Smart Coder</span>
            </div>
            <p className="text-muted small leading-relaxed mb-4">
              AI-powered code intelligence for modern developers. Optimize, translate, debug, and secure your code with local Small Language Models (Ollama Phi-3) and Algorand-powered x402 micropayments.
            </p>
            <div className="d-flex gap-2">
              <span className="badge-ollama">
                <Cpu size={14} /> Ollama Phi-3
              </span>
              <span className="badge-algorand">
                <Shield size={14} /> Algorand x402
              </span>
            </div>
          </div>

          {/* Product Links */}
          <div className="col-lg-2 col-md-3 col-6">
            <h6 className="text-white fw-semibold mb-3">Product</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small">
              <li><Link to="/" className="text-muted text-decoration-none hover-white">Home</Link></li>
              <li><Link to="/optimize" className="text-muted text-decoration-none hover-white">Optimize</Link></li>
              <li><Link to="/repository" className="text-muted text-decoration-none hover-white">Repository</Link></li>
              <li><Link to="/docs" className="text-muted text-decoration-none hover-white">Documentation</Link></li>
              <li><Link to="/about" className="text-muted text-decoration-none hover-white">About Us</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="col-lg-3 col-md-3 col-6">
            <h6 className="text-white fw-semibold mb-3">Core Features</h6>
            <ul className="list-unstyled d-flex flex-column gap-2 small text-muted">
              <li>AI Code Optimization</li>
              <li>Security Vulnerability Scan</li>
              <li>Language Translation</li>
              <li>Unit Test Generator</li>
              <li>Complexity & Performance Metrics</li>
            </ul>
          </div>

          {/* Technology */}
          <div className="col-lg-3 col-md-6">
            <h6 className="text-white fw-semibold mb-3">Tech Stack</h6>
            <div className="d-flex flex-wrap gap-2">
              {['React.js', 'Vite', 'Node.js', 'Express', 'Monaco', 'Ollama', 'Phi-3 Mini', 'Algorand', 'x402 Protocol'].map((tech, idx) => (
                <span key={idx} className="badge bg-secondary bg-opacity-25 border border-secondary border-opacity-50 text-white-50 px-2 py-1 rounded small">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-top border-secondary border-opacity-25 pt-4 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-3">
          <p className="small mb-0 text-muted">
            © {new Date().getFullYear()} Smart Coder. Built for Hackathons • Powered by AI + Blockchain.
          </p>
          <div className="d-flex gap-3 small text-muted">
            <span>Algorand Testnet Enabled</span>
            <span>•</span>
            <span>x402 Standard</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
