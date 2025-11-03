import React, { useState } from 'react';
import './ResultPage.css';
import { downloadPPTX } from '../utils/pptxGenerator';

function ResultPage({ data, onStartOver, onNavigate, design }) {
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  const handleDownload = async (format) => {
    setDownloading(true);
    setDownloadError('');

    try {
      const filename = (data.topic || data.metadata?.topic || 'presentation').replace(/\s+/g, '_');

      if (format === 'json') {
        // Download as JSON (local, no backend needed)
        const jsonStr = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `${filename}.json`);
        document.body.appendChild(link);
        link.click();
        link.remove();
        window.URL.revokeObjectURL(url);
      } else if (format === 'pptx') {
        // Download as PPTX using client-side generation
        const result = await downloadPPTX(data, design);
        if (!result.success) {
          setDownloadError('PowerPoint generation failed: ' + result.error);
        }
      }
    } catch (err) {
      console.error('Download error:', err);
      setDownloadError('Download failed: ' + err.message);
    } finally {
      setDownloading(false);
    }
  };

  const handleEditDetails = () => {
    if (onNavigate) {
      onNavigate('search');
    }
  };

  const handleNewPresentation = () => {
    if (onStartOver) {
      onStartOver();
    } else if (onNavigate) {
      onNavigate('home');
    }
  };

  return (
    <div className="container result-container">
      <div className="header">
        <div className="success-icon">✅</div>
        <h1>Presentation Generated Successfully!</h1>
        <p>Your AI-powered presentation is ready</p>
      </div>

      <div className="result-summary">
        <h2>📊 Presentation Details</h2>
        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">Topic:</span>
            <span className="detail-value">{data.topic || data.metadata?.topic}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Slides:</span>
            <span className="detail-value">{data.metadata?.slideCount || data.slideCount}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Theme:</span>
            <span className="detail-value">{data.settings?.theme || data.theme}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Category:</span>
            <span className="detail-value">{data.settings?.category || data.category}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Audience:</span>
            <span className="detail-value">{data.settings?.audience || data.audienceLevel}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Language:</span>
            <span className="detail-value">{data.settings?.language || data.language}</span>
          </div>
        </div>
      </div>

      {data.slides && data.slides.length > 0 && (
        <div className="slides-preview">
          <h3>📑 Slide Overview</h3>
          <div className="slides-list">
            {data.slides.map((slide, index) => (
              <div key={index} className="slide-card">
                <div className="slide-number">{index + 1}</div>
                <div className="slide-content">
                  <h4>{slide.title}</h4>
                  {slide.subtitle && <p className="slide-subtitle">{slide.subtitle}</p>}
                  {slide.bullets && slide.bullets.length > 0 && (
                    <ul className="slide-bullets">
                      {slide.bullets.slice(0, 3).map((bullet, i) => (
                        <li key={i}>{bullet}</li>
                      ))}
                      {slide.bullets.length > 3 && <li>...</li>}
                    </ul>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {downloadError && (
        <div className="error-message">
          ⚠️ {downloadError}
        </div>
      )}

      <div className="action-buttons">
        <h3>💾 Download Your Presentation</h3>
        <div className="download-grid">
          <button
            className="download-btn pptx"
            onClick={() => handleDownload('pptx')}
            disabled={downloading}
          >
            <span className="download-icon">📊</span>
            <span className="download-label">PowerPoint</span>
            <span className="download-format">.pptx</span>
          </button>
          
          <button
            className="download-btn json"
            onClick={() => handleDownload('json')}
            disabled={downloading}
          >
            <span className="download-icon">📄</span>
            <span className="download-label">JSON Data</span>
            <span className="download-format">.json</span>
          </button>
        </div>
        
        <div className="secondary-actions">
          <button
            className="btn-edit"
            onClick={handleEditDetails}
            disabled={downloading}
          >
            ✏️ Edit Details
          </button>
          
          <button
            className="btn-start-over"
            onClick={handleNewPresentation}
            disabled={downloading}
          >
            🔄 Create Another Presentation
          </button>
        </div>
      </div>
    </div>
  );
}

export default ResultPage;
