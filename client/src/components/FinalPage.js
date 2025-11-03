import React, { useState } from 'react';
import './FinalPage.css';
import { getDesign } from '../designs/defaultDesigns';
import { generateSlides } from '../utils/slideBuilder';
import { generatePresentationContent } from '../services/geminiService';

function FinalPage({ data, onNavigate }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState({ current: 0, total: 0, message: '' });

  const handleGenerate = async () => {
    setLoading(true);
    setError('');

    try {
      const design = getDesign(data.theme || 'corporate', data.category || 'business');
      const slideCount = parseInt(data.slideCount);
      
      setProgress({ current: 0, total: slideCount, message: '🚀 Starting AI generation...' });
      
      // Try Gemini AI - it will generate each slide one by one
      let generatedSlides = null;
      let useAI = true;
      
      console.log('🤖 Calling Gemini AI for individual slide generation...');
      
      const geminiResult = await generatePresentationContent({
        topic: data.topic,
        slides: slideCount,
        category: data.category,
        audience: data.audienceLevel,
        language: data.language || 'en'
      });

      if (geminiResult.success) {
        console.log('✅ Gemini AI generation successful!');
        generatedSlides = geminiResult.slides;
        setProgress({ current: slideCount, total: slideCount, message: '🎉 All slides generated!' });
      } else {
        console.warn('⚠️ Gemini AI failed, using local templates:', geminiResult.error);
        useAI = false;
        setProgress({ current: 0, total: slideCount, message: '📝 Using local templates...' });
        generatedSlides = generateSlides(data.topic, slideCount);
      }

      const generatedData = {
        topic: data.topic,
        slides: generatedSlides,
        metadata: { 
          slideCount: generatedSlides.length,
          topic: data.topic,
          generatedWith: useAI ? 'Gemini AI' : 'Local Templates',
          generatedAt: new Date().toISOString()
        },
        settings: {
          theme: data.theme,
          category: data.category,
          audience: data.audienceLevel,
          language: data.language || 'en'
        },
        options: {
          includeImages: data.includeImages,
          includeCharts: data.includeCharts,
          includeNotes: data.includeSpeakerNotes,
          includeReferences: true
        }
      };

      // Navigate to result page with generated data
      setTimeout(() => {
        onNavigate('result', { generatedData, design });
      }, 1500); // Small delay to show loading state

    } catch (err) {
      console.error('Generation error:', err);
      setError('Failed to generate presentation. Please check your inputs and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="final-page">
      <header className="final-header">
        <div className="final-header-content">
          <div className="header-left">
            <i className="fas fa-presentation"></i>
            <h1>AI Presentation Maker</h1>
          </div>
          <button onClick={() => onNavigate('home')} className="close-btn">
            <i className="fas fa-times"></i>
          </button>
        </div>
      </header>

      <div className="final-container">
        {/* Progress */}
        <div className="progress-steps">
          <div className="step completed">
            <div className="step-icon"><i className="fas fa-check"></i></div>
            <span>Topic</span>
          </div>
          <div className="step-line complete"></div>
          <div className="step completed">
            <div className="step-icon"><i className="fas fa-check"></i></div>
            <span>Theme</span>
          </div>
          <div className="step-line complete"></div>
          <div className="step active">
            <div className="step-icon"><i className="fas fa-magic"></i></div>
            <span>Generate</span>
          </div>
        </div>

        <div className="final-card">
          <div className="final-header-section">
            <i className="fas fa-check-circle success-icon"></i>
            <h2>Review Your Presentation</h2>
            <p>Confirm your settings before generating</p>
          </div>

          {error && (
            <div className="error-box">
              <i className="fas fa-exclamation-circle"></i>
              {error}
            </div>
          )}

          <div className="review-grid">
            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-file-alt"></i> Topic
              </div>
              <div className="review-value">{data.topic}</div>
            </div>

            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-layer-group"></i> Slides
              </div>
              <div className="review-value">{data.slideCount} slides</div>
            </div>

            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-palette"></i> Theme
              </div>
              <div className="review-value capitalize">{data.theme}</div>
            </div>

            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-tag"></i> Category
              </div>
              <div className="review-value capitalize">{data.category}</div>
            </div>

            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-users"></i> Audience
              </div>
              <div className="review-value capitalize">{data.audienceLevel}</div>
            </div>

            <div className="review-item">
              <div className="review-label">
                <i className="fas fa-language"></i> Language
              </div>
              <div className="review-value">{data.language === 'en' ? 'English' : data.language}</div>
            </div>
          </div>

          <div className="options-review">
            <h3>Selected Options</h3>
            <div className="options-list">
              {data.includeImages && (
                <div className="option-chip">
                  <i className="fas fa-image"></i> Images & Icons
                </div>
              )}
              {data.includeCharts && (
                <div className="option-chip">
                  <i className="fas fa-chart-bar"></i> Data Visualizations
                </div>
              )}
              {data.includeSpeakerNotes && (
                <div className="option-chip">
                  <i className="fas fa-comment"></i> Speaker Notes
                </div>
              )}
            </div>
          </div>

          <div className="final-actions">
            <button onClick={() => onNavigate('theme')} className="btn-secondary" disabled={loading}>
              ← Edit Settings
            </button>
            <button onClick={handleGenerate} className="btn-generate" disabled={loading}>
              {loading ? (
                <>
                  <span className="spinner"></span>
                  {progress.message || 'Generating...'}
                </>
              ) : (
                <>
                  <i className="fas fa-magic"></i>
                  Generate Presentation
                </>
              )}
            </button>
          </div>

          {loading && progress.total > 0 && (
            <div className="generation-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${(progress.current / progress.total) * 100}%` }}
                ></div>
              </div>
              <div className="progress-text">
                {progress.current} / {progress.total} slides generated
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default FinalPage;
