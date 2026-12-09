import React, { useState } from 'react';
import { BookOpen, Cpu, Shield, Code2, Terminal, Layers, Lock, CheckCircle2 } from 'lucide-react';

export default function DocsPage() {
  const [activeSection, setActiveSection] = useState('getting-started');

  return (
    <div className="container-fluid px-4 py-5">
      <div className="row g-4">
        {/* Sidebar Nav */}
        <div className="col-lg-3">
          <div className="glass-card p-3 sticky-top" style={{ top: '90px' }}>
            <h6 className="text-white-50 uppercase small font-mono fw-bold px-3 mb-3">Documentation</h6>
            <div className="nav flex-column nav-pills gap-1">
              {[
                { id: 'getting-started', label: '1. Getting Started', icon: <BookOpen size={16} /> },
                { id: 'installation', label: '2. Local Setup & Ollama', icon: <Cpu size={16} /> },
                { id: 'architecture', label: '3. Platform Architecture', icon: <Layers size={16} /> },
                { id: 'api-reference', label: '4. REST API Reference', icon: <Terminal size={16} /> },
                { id: 'x402-payments', label: '5. Algorand x402 Micropayments', icon: <Lock size={16} /> },
                { id: 'languages', label: '6. Supported Languages', icon: <Code2 size={16} /> }
              ].map((item) => (
                <button
                  key={item.id}
                  className={`nav-link text-start d-flex align-items-center gap-2 rounded-3 px-3 py-2 small ${
                    activeSection === item.id ? 'bg-primary text-white fw-bold' : 'text-white-50 hover-white'
                  }`}
                  onClick={() => setActiveSection(item.id)}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="col-lg-9">
          <div className="glass-card p-4 p-md-5">
            {activeSection === 'getting-started' && (
              <div>
                <h2 className="fw-bold text-white mb-3">Getting Started with Smart Coder</h2>
                <p className="text-muted leading-relaxed mb-4">
                  Smart Coder is a developer-centric AI code optimization and intelligence platform designed to eliminate performance bottlenecks, refactor Spaghetti code, enforce security best practices, and automate documentation and testing.
                </p>
                <div className="p-4 rounded-3 bg-dark border border-secondary border-opacity-25 mb-4">
                  <h6 className="text-info font-mono fw-bold mb-2">Core Workflow:</h6>
                  <ol className="text-muted small mb-0 d-flex flex-column gap-2">
                    <li>Navigate to <code>/optimize</code> dashboard.</li>
                    <li>Select your target programming language (Python, JS, TS, Java, C++, Go, Rust).</li>
                    <li>Paste your function or algorithm.</li>
                    <li>Click <strong>Analyze</strong> for static complexity scoring or <strong>Optimize (0.001 ALGO x402)</strong> for full refactoring.</li>
                  </ol>
                </div>
              </div>
            )}

            {activeSection === 'installation' && (
              <div>
                <h2 className="fw-bold text-white mb-3">Local Setup & Ollama Phi-3 Integration</h2>
                <p className="text-muted leading-relaxed mb-4">
                  Smart Coder is built to leverage local Small Language Models (SLMs) via Ollama, preserving code privacy while running inference locally.
                </p>

                <h6 className="text-white fw-semibold mb-2">1. Install Ollama</h6>
                <pre className="p-3 rounded bg-dark border border-secondary text-info font-mono small mb-4">
                  <code>curl -fsSL https://ollama.com/install.sh | sh</code>
                </pre>

                <h6 className="text-white fw-semibold mb-2">2. Pull Phi-3 Mini Model</h6>
                <pre className="p-3 rounded bg-dark border border-secondary text-info font-mono small mb-4">
                  <code>ollama pull phi3</code>
                </pre>

                <h6 className="text-white fw-semibold mb-2">3. Automatic Fallback Mode</h6>
                <p className="text-muted small">
                  If Ollama is not detected on port 11434 during hackathon presentations, Smart Coder automatically defaults to high-fidelity AI demo responses so every feature remains 100% functional!
                </p>
              </div>
            )}

            {activeSection === 'architecture' && (
              <div>
                <h2 className="fw-bold text-white mb-3">Platform Architecture</h2>
                <p className="text-muted leading-relaxed mb-4">
                  The application is structured into a React Vite frontend and a Node.js Express API backend enforcing the HTTP 402 payment specification.
                </p>

                <div className="p-4 rounded-3 bg-dark border border-info border-opacity-30 mb-4 font-mono small text-info">
                  React Client (Port 3000) → Express Gateway (Port 5000) → x402 Payment Middleware → Algorand Testnet & Ollama Engine
                </div>
              </div>
            )}

            {activeSection === 'api-reference' && (
              <div>
                <h2 className="fw-bold text-white mb-3">REST API Reference</h2>
                <div className="table-responsive">
                  <table className="table table-dark small align-middle">
                    <thead>
                      <tr className="text-muted">
                        <th>Method</th>
                        <th>Endpoint</th>
                        <th>Auth / Protocol</th>
                        <th>Description</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td><span className="badge bg-success">GET</span></td>
                        <td><code>/api/health</code></td>
                        <td>Public</td>
                        <td>Returns server & Ollama health status.</td>
                      </tr>
                      <tr>
                        <td><span className="badge bg-primary">POST</span></td>
                        <td><code>/api/analyze</code></td>
                        <td>Public</td>
                        <td>Static Big-O and complexity metrics.</td>
                      </tr>
                      <tr>
                        <td><span className="badge bg-danger">POST</span></td>
                        <td><code>/api/optimize</code></td>
                        <td><span className="badge-algorand">X-402-Payment</span></td>
                        <td>Premium AI code optimization.</td>
                      </tr>
                      <tr>
                        <td><span className="badge bg-primary">POST</span></td>
                        <td><code>/api/translate</code></td>
                        <td>Public</td>
                        <td>Multi-language code translation.</td>
                      </tr>
                      <tr>
                        <td><span className="badge bg-primary">POST</span></td>
                        <td><code>/api/security-scan</code></td>
                        <td>Public</td>
                        <td>OWASP security vulnerability scan.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {activeSection === 'x402-payments' && (
              <div>
                <h2 className="fw-bold text-white mb-3">Algorand x402 Micropayments</h2>
                <p className="text-muted leading-relaxed mb-3">
                  Smart Coder demonstrates the HTTP 402 Payment Required web standard. Premium endpoints inspect incoming HTTP request headers for an <code>X-402-Payment</code> transaction ID verified on the Algorand Testnet.
                </p>

                <div className="p-3 rounded bg-dark border border-warning border-opacity-40 text-warning small mb-3">
                  Micropayment Cost: <strong>0.001 ALGO</strong> (1,000 microAlgos) per optimization request.
                </div>
              </div>
            )}

            {activeSection === 'languages' && (
              <div>
                <h2 className="fw-bold text-white mb-3">Supported Languages</h2>
                <div className="row g-3">
                  {['Python (.py)', 'JavaScript (.js)', 'TypeScript (.ts)', 'Java (.java)', 'C++ (.cpp)', 'Go (.go)', 'Rust (.rs)'].map((lang, idx) => (
                    <div key={idx} className="col-md-4">
                      <div className="p-3 rounded bg-dark border border-secondary text-white font-mono small d-flex align-items-center gap-2">
                        <CheckCircle2 size={16} className="text-success" /> {lang}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
