import React, { useState } from 'react'
import './App.css'

const App = () => {
  const [prompt, setPrompt] = useState('')
  const [image, setImage] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const HF_TOKEN = import.meta.env.VITE_HF_TOKEN;

  const query = async (data) => {
    try {
      const response = await fetch(
        "https://router.huggingface.co/nscale/v1/images/generations",
        {
          headers: {
            Authorization: `Bearer ${HF_TOKEN}`,
            "Content-Type": "application/json",
          },
          method: "POST",
          body: JSON.stringify(data),
        }
      );
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} - ${errorText}`);
      }

      // Check content type
      const contentType = response.headers.get("content-type");
      if (contentType && contentType.includes("application/json")) {
        const json = await response.json();
        // Handle nscale/OpenAI format: { data: [{ b64_json: '...' }] }
        if (json.data && json.data[0].b64_json) {
          return `data:image/png;base64,${json.data[0].b64_json}`;
        }
        if (json.data && json.data[0].url) {
          return json.data[0].url;
        }
      }

      const result = await response.blob();
      return URL.createObjectURL(result);
    } catch (err) {
      console.error("Fetch Error:", err);
      throw err;
    }
  }

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setImage(null);

    try {
      const imageUrl = await query({
        response_format: "b64_json",
        prompt: prompt,
        model: "stabilityai/stable-diffusion-xl-base-1.0",
      });
      setImage(imageUrl);
    } catch (err) {
      setError("FAILED TO LINK CORE. UNABLE TO GENERATE NEURAL ASSET.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="cyber-container">
      {/* Background Grid */}
      <div className="grid-overlay"></div>
      <div className="scanlines"></div>

      <header className="header">
        <h1 className="glitch-text" data-text="NEURAL IMAGE GEN">NEURAL IMAGE GEN</h1>
        <p className="subtitle">TRANSFORM SYNTAX INTO REALITY // STABLE DIFFUSION XL V1.0</p>
      </header>

      <main className="main-content">
        <div className="layout-grid">
          {/* Image Display SectionFirst now (for interchange) */}
          <section className="preview-section">
            <div className="preview-container">
              {loading ? (
                <div className="loading-state">
                  <div className="cyber-spinner"></div>
                  <p className="loading-text">ACCESSING_LATENT_SPACE... [{(Math.random() * 100).toFixed(0)}%]</p>
                </div>
              ) : image ? (
                <div className="image-display-wrapper">
                  <img src={image} alt="Generated Neural Asset" className="generated-image" />
                  <div className="image-meta">
                    <span>MODEL: SDXL-1.0</span>
                    <span className="status-badge blink">STABLE</span>
                  </div>
                </div>
              ) : (
                <div className="empty-preview">
                  <div className="ghost-frame">
                    <div className="scan-line-v"></div>
                  </div>
                  <p>WAITING FOR NEURAL SEQUENCE...</p>
                </div>
              )}
              <div className="frame-corner br"></div>
              <div className="frame-corner tl"></div>
            </div>
          </section>

          {/* Input Section Second */}
          <section className="input-section">
            <div className="input-module">
              <div className="module-header">
                <span className="module-id">ID: PROMPT_01</span>
                <span className="module-status">READY</span>
              </div>
              
              <div className="input-wrapper">
                <textarea
                  className="prompt-input"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Materialize your vision..."
                />
                <div className="corner-decor top-left"></div>
                <div className="corner-decor bottom-right"></div>
              </div>
              
              <button 
                className={`generate-btn ${loading ? 'loading' : ''}`} 
                onClick={handleGenerate}
                disabled={loading}
              >
                <div className="btn-inner">
                  {loading ? (
                    <span className="btn-status">PROCESSING_NEURONS...</span>
                  ) : (
                    <span className="btn-status">EXECUTE_GENERATION</span>
                  )}
                </div>
                <div className="btn-glitch"></div>
              </button>

              {error && <div className="error-log">{error}</div>}
              
              <div className="system-specs">
                <div className="spec-item"><span>RESOL:</span> 1024x1024</div>
                <div className="spec-item"><span>ENGINE:</span> SDXL-V1</div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="footer">
        <div className="footer-line"></div>
        <p>&copy; 2026 ANTIGRAVITY // DEEP NEURAL INTERFACE</p>
      </footer>
    </div>
  )
}

export default App
