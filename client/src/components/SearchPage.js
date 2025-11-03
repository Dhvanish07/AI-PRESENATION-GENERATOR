import React, { useState, useEffect } from 'react';
import './SearchPage.css';

const sampleTopics = [
  {
    title: 'AI & Technology',
    description: 'Future trends and applications',
    icon: 'fa-robot',
    color: 'purple',
    text: 'The Future of Artificial Intelligence\nExploring AI trends, applications, and ethical considerations in the modern world.'
  },
  {
    title: 'Environment',
    description: 'Climate and sustainability',
    icon: 'fa-leaf',
    color: 'green',
    text: 'Climate Change and Sustainability\nUnderstanding global warming, renewable energy, and sustainable practices for a better future.'
  },
  {
    title: 'Marketing',
    description: 'Modern digital strategies',
    icon: 'fa-chart-line',
    color: 'blue',
    text: 'Digital Marketing Strategies 2024\nComprehensive guide to social media, SEO, content marketing, and analytics.'
  },
  {
    title: 'Space Science',
    description: 'Mars and beyond',
    icon: 'fa-rocket',
    color: 'red',
    text: 'Space Exploration: Journey to Mars\nDiscovering Mars missions, technology, and the future of human space colonization.'
  },
  {
    title: 'Business',
    description: 'Startup essentials',
    icon: 'fa-lightbulb',
    color: 'yellow',
    text: 'Startup Success Strategies\nKey principles for launching and scaling a successful startup in today\'s competitive market.'
  },
  {
    title: 'Health',
    description: 'Mental wellness',
    icon: 'fa-heart',
    color: 'pink',
    text: 'Mental Health Awareness\nUnderstanding mental health, stress management, and wellness strategies for modern life.'
  }
];

function SearchPage({ onNavigate }) {
  const [formData, setFormData] = useState({
    topic: '',
    slideCount: '8',
    presentationType: 'business',
    audienceLevel: 'intermediate',
    language: 'en',
    includeImages: true,
    includeCharts: true,
    includeSpeakerNotes: false
  });

  const [charCount, setCharCount] = useState(0);
  const [isValid, setIsValid] = useState(false);

  useEffect(() => {
    setIsValid(formData.topic.trim().length > 10);
    setCharCount(formData.topic.length);
  }, [formData.topic]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const fillTopic = (text) => {
    setFormData(prev => ({ ...prev, topic: text }));
  };

  const handleNext = () => {
    if (formData.topic.trim().length === 0) {
      alert('Please enter a topic before proceeding.');
      return;
    }
    onNavigate('theme', formData);
  };

  return (
    <div className="search-page">
      {/* Header */}
      <header className="search-header">
        <div className="search-header-content">
          <div className="header-left">
            <i className="fas fa-presentation"></i>
            <h1>AI Presentation Maker</h1>
          </div>
          <button onClick={() => onNavigate('home')} className="close-btn">
            <i className="fas fa-times"></i>
          </button>
        </div>
      </header>

      <div className="search-container">
        {/* Progress Steps */}
        <div className="progress-steps">
          <div className="step active">
            <div className="step-icon">
              <i className="fas fa-search"></i>
            </div>
            <span>Topic</span>
          </div>
          <div className="step-line"></div>
          <div className="step">
            <div className="step-icon">
              <i className="fas fa-palette"></i>
            </div>
            <span>Theme</span>
          </div>
          <div className="step-line"></div>
          <div className="step">
            <div className="step-icon">
              <i className="fas fa-magic"></i>
            </div>
            <span>Generate</span>
          </div>
        </div>

        <div className="search-grid">
          {/* Main Content */}
          <div className="search-main">
            <div className="search-card">
              <div className="card-header">
                <h2>What's your presentation about?</h2>
                <p>Describe your topic, and we'll create a professional presentation for you.</p>
              </div>

              {/* Topic Input */}
              <div className="form-group">
                <label>
                  <i className="fas fa-pencil-alt"></i> Topic or Description
                </label>
                <textarea
                  name="topic"
                  value={formData.topic}
                  onChange={handleChange}
                  rows="5"
                  placeholder="e.g., The impact of artificial intelligence on modern healthcare, including diagnosis, treatment, and patient care..."
                />
                <div className="input-footer">
                  <span className="input-hint">
                    <i className="fas fa-info-circle"></i> Be specific for better results
                  </span>
                  <span className="char-count">{charCount} characters</span>
                </div>
              </div>

              {/* Advanced Options */}
              <div className="options-grid">
                <div className="form-group">
                  <label>
                    <i className="fas fa-layer-group"></i> Number of Slides
                  </label>
                  <select name="slideCount" value={formData.slideCount} onChange={handleChange}>
                    <option value="5">5 Slides (Quick)</option>
                    <option value="8">8 Slides (Standard)</option>
                    <option value="10">10 Slides (Detailed)</option>
                    <option value="12">12 Slides (Comprehensive)</option>
                    <option value="15">15 Slides (In-depth)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-briefcase"></i> Presentation Type
                  </label>
                  <select name="presentationType" value={formData.presentationType} onChange={handleChange}>
                    <option value="business">Business/Corporate</option>
                    <option value="educational">Educational</option>
                    <option value="marketing">Marketing/Sales</option>
                    <option value="technical">Technical/Report</option>
                    <option value="creative">Creative/Pitch</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-users"></i> Audience Level
                  </label>
                  <select name="audienceLevel" value={formData.audienceLevel} onChange={handleChange}>
                    <option value="beginner">Beginner/General</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced/Expert</option>
                    <option value="executive">Executive Summary</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>
                    <i className="fas fa-language"></i> Language
                  </label>
                  <select name="language" value={formData.language} onChange={handleChange}>
                    <option value="en">English</option>
                    <option value="es">Spanish</option>
                    <option value="fr">French</option>
                    <option value="de">German</option>
                    <option value="zh">Chinese</option>
                    <option value="ja">Japanese</option>
                    <option value="hi">Hindi</option>
                  </select>
                </div>
              </div>

              {/* Checkboxes */}
              <div className="form-group">
                <label className="section-label">
                  <i className="fas fa-sliders-h"></i> Additional Options
                </label>
                <div className="checkbox-group">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="includeImages"
                      checked={formData.includeImages}
                      onChange={handleChange}
                    />
                    <span>Include suggested images and icons</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="includeCharts"
                      checked={formData.includeCharts}
                      onChange={handleChange}
                    />
                    <span>Add data visualization suggestions</span>
                  </label>
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      name="includeSpeakerNotes"
                      checked={formData.includeSpeakerNotes}
                      onChange={handleChange}
                    />
                    <span>Generate speaker notes</span>
                  </label>
                </div>
              </div>

              {/* Action Button */}
              <button
                className={`next-btn ${!isValid ? 'disabled' : ''}`}
                onClick={handleNext}
                disabled={!isValid}
              >
                <span>Continue to Theme Selection</span>
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="search-sidebar">
            <div className="sidebar-card">
              <div className="sidebar-header">
                <i className="fas fa-lightbulb"></i>
                <h3>Quick Start Ideas</h3>
              </div>
              <p className="sidebar-subtitle">Click any topic to get started instantly</p>

              <div className="topics-list">
                {sampleTopics.map((topic, index) => (
                  <div
                    key={index}
                    className={`topic-card ${topic.color}`}
                    onClick={() => fillTopic(topic.text)}
                  >
                    <i className={`fas ${topic.icon}`}></i>
                    <div className="topic-content">
                      <h4>{topic.title}</h4>
                      <p>{topic.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pro Tips */}
              <div className="tips-card">
                <h4>
                  <i className="fas fa-graduation-cap"></i> Pro Tips
                </h4>
                <ul>
                  <li>
                    <i className="fas fa-check-circle"></i>
                    <span>Be specific about your topic for better results</span>
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>
                    <span>Include key points you want to cover</span>
                  </li>
                  <li>
                    <i className="fas fa-check-circle"></i>
                    <span>Mention your target audience if relevant</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SearchPage;
