import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const Result = () => {
  const navigate = useNavigate();
  const [topic, setTopic] = useState("");
  const [slidesCount, setSlidesCount] = useState("");
  const [theme, setTheme] = useState("");
  const [category, setCategory] = useState("");
  const [generating, setGenerating] = useState(false);
  const [downloadLink, setDownloadLink] = useState(null);

  useEffect(() => {
    setTopic(sessionStorage.getItem("selectedTopic") || "Not specified");
    setSlidesCount(sessionStorage.getItem("selectedSlides") || "Default (8-12)");
    setTheme(sessionStorage.getItem("selectedTheme") || "No theme selected");
    setCategory(sessionStorage.getItem("selectedCategory") || "No category selected");
  }, []);

  async function generatePPT() {
    setGenerating(true);
    setDownloadLink(null);

    const assembled = `Topic: ${topic}\nSlides: ${slidesCount}\nTheme: ${theme}\nCategory: ${category}`;

    try {
      const resp = await fetch('/generate-and-export', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: assembled }),
      });

      if (!resp.ok) {
        const err = await resp.json().catch(() => ({ error: 'unknown' }));
        alert('Generation failed: ' + (err.error || resp.statusText));
        return;
      }

      const data = await resp.json();
      if (data.downloadLink) {
        // make full URL if needed
        const link = data.downloadLink.startsWith('http') ? data.downloadLink : `${window.location.origin}${data.downloadLink}`;
        setDownloadLink(link);
      } else {
        alert('No download link returned from server.');
      }
    } catch (e) {
      console.error(e);
      alert('Error generating PPTX. See console.');
    } finally {
      setGenerating(false);
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="w-full max-w-2xl p-6 bg-white rounded-lg shadow-md text-center">

        <h1 className="text-2xl font-semibold text-green-600 mb-4">🎉 Presentation Generator</h1>

        <div className="text-left bg-gray-100 p-4 rounded-lg mb-6">
          <p className="mb-2"><strong>📌 Topic:</strong> {topic}</p>
          <p className="mb-2"><strong>📑 Slides:</strong> {slidesCount}</p>
          <p className="mb-2"><strong>🎨 Theme:</strong> {theme}</p>
          <p className="mb-2"><strong>📂 Category:</strong> {category}</p>
        </div>

        <div className="flex justify-center items-center space-x-4">
          <button
            onClick={generatePPT}
            disabled={generating}
            className={`px-6 py-3 rounded-lg text-white ${generating ? 'bg-blue-400' : 'bg-blue-600 hover:bg-blue-700'}`}
          >
            {generating ? 'Generating…' : 'Generate PPTX'}
          </button>

          <a
            href={downloadLink || '#'}
            download
            className={`px-6 py-3 rounded-lg text-white ${downloadLink ? 'bg-green-600 hover:bg-green-700' : 'bg-green-600 opacity-50 pointer-events-none'}`}
          >
            📥 Download PPTX
          </a>

          <button
            onClick={() => navigate('/')}
            className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500"
          >
            Create New Presentation
          </button>
        </div>
      </div>
    </div>
  );
};

export default Result;
