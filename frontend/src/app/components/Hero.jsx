'use client';
import React from 'react';

function Hero({
  searchQuery,
  setSearchQuery,
  onSearch,
  onExploreClick,
  onPublishClick,
  searchInputRef,
}) {
  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Discover APIs.
          <br />
          <span>Build Faster.</span>
        </h1>

        <p>
          Find the perfect APIs for your next project.
          <br />
          Connect, integrate, and create amazing things with one API key.
        </p>

        <form onSubmit={handleSubmit} className="search-box">
          <span>🔍</span>

          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search for APIs (e.g., weather, ai, currency, maps)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <button type="submit">
            Search
          </button>
        </form>

        <div className="hero-buttons">
          <button
            type="button"
            className="primary-btn"
            onClick={onExploreClick}
          >
            Explore APIs →
          </button>

          <button
            type="button"
            className="secondary-btn"
            onClick={onPublishClick}
          >
            Publish Your API
          </button>
        </div>
      </div>

      <div className="hero-visual">
        <div className="glow-circle"></div>

        <div className="laptop">
          💻
        </div>

        <div className="floating-icon icon-1" title="API Engine">
          ⚙️
        </div>

        <div className="floating-icon icon-2" title="Cloud Hosted">
          ☁️
        </div>

        <div className="floating-icon icon-3" title="Secure Endpoints">
          🛡️
        </div>

        <div className="floating-icon icon-4" title="Database Connected">
          💾
        </div>

        <div className="floating-icon icon-5" title="Code Ready">
          &lt;/&gt;
        </div>
      </div>
    </section>
  );
}

export default Hero;
