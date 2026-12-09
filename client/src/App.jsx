import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

import HomePage from './pages/HomePage';
import OptimizePage from './pages/OptimizePage';
import RepositoryPage from './pages/RepositoryPage';
import DocsPage from './pages/DocsPage';
import AboutPage from './pages/AboutPage';

export default function App() {
  return (
    <Router basename={import.meta.env.BASE_URL}>
      <div className="d-flex flex-column min-vh-100">
        <Navbar />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/optimize" element={<OptimizePage />} />
            <Route path="/repository" element={<RepositoryPage />} />
            <Route path="/docs" element={<DocsPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
