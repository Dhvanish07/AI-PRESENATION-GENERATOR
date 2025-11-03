import React, { useState } from 'react';
import './ThemePage.css';

const themes = [
  { id: 'corporate', name: 'Corporate', color: '#2563eb', description: 'Professional and formal' },
  { id: 'modern', name: 'Modern', color: '#7c3aed', description: 'Clean and contemporary' },
  { id: 'creative', name: 'Creative', color: '#dc2626', description: 'Bold and artistic' },
  { id: 'minimal', name: 'Minimal', color: '#374151', description: 'Simple and elegant' }
];

const categories = [
  { id: 'education', name: 'Education', icon: 'fa-graduation-cap', color: 'purple', tags: ['Academic', 'Training', 'Learning'] },
  { id: 'business', name: 'Business', icon: 'fa-briefcase', color: 'blue', tags: ['Corporate', 'Pitch', 'Reports'] },
  { id: 'technology', name: 'Technology', icon: 'fa-microchip', color: 'green', tags: ['Tech', 'Innovation', 'Product'] },
  { id: 'health', name: 'Health & Medical', icon: 'fa-heartbeat', color: 'red', tags: ['Medical', 'Health', 'Wellness'] },
  { id: 'marketing', name: 'Marketing', icon: 'fa-bullhorn', color: 'orange', tags: ['Campaigns', 'Brand', 'Promo'] },
  { id: 'finance', name: 'Finance', icon: 'fa-chart-line', color: 'green', tags: ['Financial', 'Investment', 'Economy'] }
];

function ThemePage({ data, onNavigate }) {
  const [selectedTheme, setSelectedTheme] = useState('corporate');
  const [selectedCategory, setSelectedCategory] = useState('education');

  const handleGenerate = () => {
    onNavigate('final', {
      theme: selectedTheme,
      category: selectedCategory
    });
  };

  return (
    <div className="theme-page">
      <header className="theme-header">
        <div className="theme-header-content">
          <div className="header-left">
            <i className="fas fa-presentation"></i>
            <h1>AI Presentation Maker</h1>
          </div>
          <button onClick={() => onNavigate('home')} className="close-btn">
            <i className="fas fa-times"></i>
          </button>
        </div>
      </header>

      <div className="theme-container">
        {/* Progress */}
        <div className="progress-steps">
          <div className="step completed">
            <div className="step-icon"><i className="fas fa-check"></i></div>
            <span>Topic</span>
          </div>
          <div className="step-line complete"></div>
          <div className="step active">
            <div className="step-icon"><i className="fas fa-palette"></i></div>
            <span>Theme</span>
          </div>
          <div className="step-line"></div>
          <div className="step">
            <div className="step-icon"><i className="fas fa-magic"></i></div>
            <span>Generate</span>
          </div>
        </div>

        {/* Theme Selection */}
        <div className="theme-section">
          <h2>Select a Theme</h2>
          <p className="section-desc">Choose a visual style for your presentation</p>
          <div className="theme-grid">
            {themes.map(theme => (
              <div
                key={theme.id}
                className={`theme-card ${selectedTheme === theme.id ? 'selected' : ''}`}
                onClick={() => setSelectedTheme(theme.id)}
                style={{ '--theme-color': theme.color }}
              >
                <div className="theme-preview" style={{ background: theme.color }}></div>
                <h3>{theme.name}</h3>
                <p>{theme.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Category Selection */}
        <div className="category-section">
          <h2>Select a Category</h2>
          <p className="section-desc">Choose the category that best fits your presentation</p>
          <div className="category-grid">
            {categories.map(cat => (
              <div
                key={cat.id}
                className={`category-card ${selectedCategory === cat.id ? 'selected' : ''} ${cat.color}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <div className="category-header">
                  <i className={`fas ${cat.icon}`}></i>
                  <h3>{cat.name}</h3>
                </div>
                <div className="category-tags">
                  {cat.tags.map((tag, i) => <span key={i}>{tag}</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="theme-actions">
          <button onClick={() => onNavigate('search')} className="btn-secondary">
            ← Back
          </button>
          <button onClick={handleGenerate} className="btn-primary">
            Continue to Review
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ThemePage;
