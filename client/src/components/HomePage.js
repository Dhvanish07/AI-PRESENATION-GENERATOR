import React, { useState } from 'react';
import './HomePage.css';

function HomePage({ onNavigate }) {
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="home-page">
      {/* Header */}
      <header className="home-header">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo-icon">🎨</div>
            <span className="logo-text">PRESENTO.AI</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="home-main">
        <h1 className="home-title">AI Presentation Maker</h1>
        <p className="home-description">
          Need a quick and professional presentation? Let AI do the work for you! 
          Generate structured slides with the perfect layout and visuals in just a few clicks.
        </p>

        {/* CTA Button */}
        <button 
          onClick={() => onNavigate('search')} 
          className="cta-button"
        >
          <span>Get Started</span>
          <i className="fas fa-arrow-right"></i>
        </button>

        {/* How It Works Button */}
        <div className="how-it-works-section">
          <button onClick={() => setShowModal(true)} className="how-it-works-btn">
            <i className="fas fa-question-circle"></i> How does it work?
          </button>
        </div>
      </main>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2 className="modal-title">How It Works</h2>
            <ul className="modal-list">
              <li>
                <i className="fas fa-check-circle text-green"></i>
                Enter your topic or upload content.
              </li>
              <li>
                <i className="fas fa-paint-brush text-blue"></i>
                AI suggests themes & layouts.
              </li>
              <li>
                <i className="fas fa-image text-purple"></i>
                Auto-adds relevant images & icons.
              </li>
              <li>
                <i className="fas fa-file-export text-red"></i>
                Export as PPTX, PDF, or share online.
              </li>
            </ul>
            <button onClick={() => setShowModal(false)} className="modal-btn">
              Got it!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default HomePage;
