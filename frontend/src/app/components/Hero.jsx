function Hero() {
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
          Connect, integrate and create amazing things.
        </p>

        <div className="search-box">

          <span>🔍</span>

          <input
            type="text"
            placeholder="Search for APIs, categories, or keywords..."
          />

          <button>
            Search
          </button>

        </div>

        <div className="hero-buttons">

          <button className="primary-btn">
            Explore APIs →
          </button>

          <button className="secondary-btn">
            Publish Your API
          </button>

        </div>

      </div>

      <div className="hero-visual">

        <div className="glow-circle"></div>

        <div className="laptop">
          💻
        </div>

        <div className="floating-icon icon-1">
          ⚙️
        </div>

        <div className="floating-icon icon-2">
          ☁️
        </div>

        <div className="floating-icon icon-3">
          🛡️
        </div>

        <div className="floating-icon icon-4">
          💾
        </div>

        <div className="floating-icon icon-5">
          &lt;/&gt;
        </div>

      </div>

    </section>
  );
}

export default Hero;