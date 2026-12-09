import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Zap, Github, Code2, Menu, X, Cpu, ShieldCheck } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar navbar-expand-lg sticky-top glass-nav navbar-dark py-3">
      <div className="container-fluid px-4">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4">
          <div className="p-2 rounded-3 bg-primary bg-opacity-25 border border-primary border-opacity-50 text-primary">
            <Zap size={22} className="text-info" />
          </div>
          <span className="gradient-text fw-extrabold tracking-tight">Smart Coder</span>
        </Link>

        {/* Mobile Toggle Button */}
        <button
          className="navbar-toggler border-0 text-white"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Nav Links */}
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <Link to="/" className={`nav-link text-white-50 px-3 ${isActive('/') ? 'text-white fw-bold active' : ''}`}>
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/optimize" className={`nav-link text-white-50 px-3 ${isActive('/optimize') ? 'text-white fw-bold active' : ''}`}>
                Optimize
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/repository" className={`nav-link text-white-50 px-3 ${isActive('/repository') ? 'text-white fw-bold active' : ''}`}>
                Repository
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/docs" className={`nav-link text-white-50 px-3 ${isActive('/docs') ? 'text-white fw-bold active' : ''}`}>
                Documentation
              </Link>
            </li>
            <li className="nav-item">
              <Link to="/about" className={`nav-link text-white-50 px-3 ${isActive('/about') ? 'text-white fw-bold active' : ''}`}>
                About
              </Link>
            </li>
          </ul>

          {/* Right Action Buttons */}
          <div className="d-flex align-items-center gap-3 mt-3 mt-lg-0">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline-secondary border-secondary text-white-50 btn-sm d-flex align-items-center gap-2 rounded-pill px-3"
            >
              <Github size={16} />
              <span className="d-none d-sm-inline">GitHub</span>
            </a>

            <Link
              to="/optimize"
              className="btn gradient-btn btn-sm d-flex align-items-center gap-2 rounded-pill px-4 fw-semibold py-2"
            >
              <Code2 size={18} />
              <span>Start Coding</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
