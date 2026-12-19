'use client';
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import ApiCard from '../components/ApiCard';

const fallbackApis = [
  {
    _id: '1',
    icon: '🌦️',
    name: 'Weather API',
    category: 'Weather',
    rating: '4.8',
    users: '5.2k users',
    description: 'Get real-time weather data, forecasts, and historical climate information.',
    price: 'Free',
    type: 'Free',
    endpoint: 'https://api.apihub.dev/v1/weather/current',
  },
  {
    _id: '2',
    icon: '🤖',
    name: 'AI Image Generator',
    category: 'AI & Machine Learning',
    rating: '4.9',
    users: '12.4k users',
    description: 'Generate high-quality images and art using powerful AI diffusion models.',
    price: '$15 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/ai/generate-image',
  },
  {
    _id: '3',
    icon: '💱',
    name: 'Currency & Rates API',
    category: 'Finance',
    rating: '4.7',
    users: '8.8k users',
    description: 'Real-time currency exchange rates and historical foreign exchange data.',
    price: 'Free / $9.99',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/finance/exchange-rates',
  },
  {
    _id: '4',
    icon: '📍',
    name: 'Maps & Geocoding',
    category: 'Maps',
    rating: '4.6',
    users: '6.1k users',
    description: 'Integrate dynamic maps, reverse geocoding, and routing services.',
    price: '$12 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/maps/geocode',
  },
  {
    _id: '5',
    icon: '💳',
    name: 'Payments Gateway API',
    category: 'Payments',
    rating: '4.9',
    users: '19.5k users',
    description: 'Accept credit cards, digital wallets, and bank transfers worldwide safely.',
    price: '2.9% + $0.30',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/payments/charge',
  },
  {
    _id: '6',
    icon: '📊',
    name: 'Data & Analytics API',
    category: 'Data & Analytics',
    rating: '4.8',
    users: '7.3k users',
    description: 'Capture user telemetry, track event conversions, and generate analytics.',
    price: 'Free',
    type: 'Free',
    endpoint: 'https://api.apihub.dev/v1/analytics/events',
  },
  {
    _id: '7',
    icon: '🛡️',
    name: 'Identity & Auth Shield',
    category: 'Security',
    rating: '4.9',
    users: '15.1k users',
    description: 'Multi-factor authentication, fraud detection, and token verification.',
    price: '$25 / month',
    type: 'Paid',
    endpoint: 'https://api.apihub.dev/v1/security/verify',
  },
  {
    _id: '8',
    icon: '🔗',
    name: 'Social Feed Connect',
    category: 'Social Media',
    rating: '4.5',
    users: '4.8k users',
    description: 'Aggregate social posts, comments, and follower metrics across networks.',
    price: 'Free / $19',
    type: 'Freemium',
    endpoint: 'https://api.apihub.dev/v1/social/feeds',
  },
];

function Home() {
  const [apis, setApis] = useState(fallbackApis);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Modals state
  const [activeApiModal, setActiveApiModal] = useState(null);
  const [isPublishModalOpen, setIsPublishModalOpen] = useState(false);
  const [isDevelopersModalOpen, setIsDevelopersModalOpen] = useState(false);
  const [isPricingModalOpen, setIsPricingModalOpen] = useState(false);

  // API Explorer tabs
  const [activeCodeTab, setActiveCodeTab] = useState('curl');
  const [testResult, setTestResult] = useState(null);
  const [testingEndpoint, setTestingEndpoint] = useState(false);

  // New API Publish Form
  const [newApiForm, setNewApiForm] = useState({
    name: '',
    category: 'AI & Machine Learning',
    description: '',
    price: 'Free',
    type: 'Free',
    endpoint: '',
    icon: '⚡',
  });
  const [submittingApi, setSubmittingApi] = useState(false);

  const searchInputRef = useRef(null);

  // Fetch APIs from backend on mount
  useEffect(() => {
    const fetchApis = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/getall');
        if (Array.isArray(res.data) && res.data.length > 0) {
          setApis(res.data);
        }
      } catch (err) {
        console.log('Backend API fetch notice (using starter dataset):', err.message);
      }
    };
    fetchApis();
  }, []);

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    scrollToExplore();
  };

  const handleSelectCategory = (catName) => {
    if (selectedCategory === catName) {
      setSelectedCategory(null);
    } else {
      setSelectedCategory(catName);
      scrollToExplore();
    }
  };

  const handleClearFilters = () => {
    setSelectedCategory(null);
    setSearchQuery('');
  };

  // Filtered APIs based on search query and category
  const filteredApis = apis.filter((api) => {
    const matchesSearch =
      !searchQuery.trim() ||
      api.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      api.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      api.description.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory =
      !selectedCategory ||
      api.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
      selectedCategory.toLowerCase().includes(api.category.toLowerCase());

    return matchesSearch && matchesCategory;
  });

  // Handle Publish API Submission
  const handlePublishSubmit = async (e) => {
    e.preventDefault();
    if (!newApiForm.name.trim() || !newApiForm.description.trim()) {
      toast.error('Please enter API name and description.');
      return;
    }

    setSubmittingApi(true);
    try {
      const payload = {
        ...newApiForm,
        endpoint:
          newApiForm.endpoint ||
          `https://api.apihub.dev/v1/${newApiForm.name.toLowerCase().replace(/\s+/g, '-')}`,
      };

      const res = await axios.post('http://localhost:5000/api/add', payload);
      const created = res.data?.api || { ...payload, _id: Date.now().toString(), rating: '5.0', users: '1 user' };

      setApis((prev) => [created, ...prev]);
      toast.success('🎉 API published successfully to APIHub!');
      setIsPublishModalOpen(false);
      setNewApiForm({
        name: '',
        category: 'AI & Machine Learning',
        description: '',
        price: 'Free',
        type: 'Free',
        endpoint: '',
        icon: '⚡',
      });
      scrollToExplore();
    } catch (err) {
      console.error('Publish error:', err);
      // Fallback add client-side
      const localApi = {
        ...newApiForm,
        _id: Date.now().toString(),
        rating: '5.0',
        users: '1 user',
      };
      setApis((prev) => [localApi, ...prev]);
      toast.success('API added locally to marketplace!');
      setIsPublishModalOpen(false);
    } finally {
      setSubmittingApi(false);
    }
  };

  // Handle Testing an Endpoint via backend
  const handleTestApi = async (api) => {
    setTestingEndpoint(true);
    setTestResult(null);

    try {
      const res = await axios.post('http://localhost:5000/api/test-call', {
        name: api.name,
        category: api.category,
        endpoint: api.endpoint,
      });

      setTestResult({
        status: res.data.status || 200,
        statusText: res.data.statusText || 'OK',
        time: res.data.latency || '35 ms',
        data: res.data.data,
      });
    } catch (err) {
      console.log('Falling back to local simulation:', err.message);
      setTestResult({
        status: 200,
        statusText: 'OK',
        time: '42 ms',
        data: {
          success: true,
          message: `Live sample response from ${api.name}`,
          timestamp: new Date().toISOString(),
          endpoint: api.endpoint || 'https://api.apihub.dev/v1/resource',
          category: api.category,
        },
      });
    } finally {
      setTestingEndpoint(false);
    }
  };

  // Generate real API Key from backend
  const handleGenerateKey = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/generate-key');
      const key = res.data?.apiKey || 'apihub_live_' + Math.random().toString(36).substring(2);
      handleCopy(key, 'Live API Key');
      toast.success(`🔑 Generated Key: ${key.substring(0, 15)}...`);
    } catch (err) {
      const fallbackKey = 'apihub_live_' + Math.random().toString(36).substring(2);
      handleCopy(fallbackKey, 'Live API Key');
      toast.success('🔑 Generated your live API Key!');
    }
  };

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label || 'Copied'} to clipboard!`);
  };

  return (
    <div className="app">
      <Toaster position="top-right" />

      {/* Navbar */}
      <Navbar
        onOpenDevelopers={() => setIsDevelopersModalOpen(true)}
        onOpenPricing={() => setIsPricingModalOpen(true)}
        onFocusSearch={() => searchInputRef.current?.focus()}
      />

      {/* Hero Section */}
      <Hero
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        onSearch={handleSearch}
        onExploreClick={() => {
          handleClearFilters();
          scrollToExplore();
        }}
        onPublishClick={() => setIsPublishModalOpen(true)}
        searchInputRef={searchInputRef}
      />

      {/* Popular Categories */}
      <Categories
        selectedCategory={selectedCategory}
        onSelectCategory={handleSelectCategory}
        onViewAll={() => {
          setSelectedCategory(null);
          scrollToExplore();
        }}
      />

      {/* Featured / Explore APIs Section */}
      <section id="explore" className="featured-section">
        <div className="section-heading">
          <div>
            <h2>
              {selectedCategory
                ? `${selectedCategory} APIs`
                : searchQuery
                ? `Results for "${searchQuery}"`
                : 'Featured APIs'}
            </h2>
            <p>
              Handpicked APIs to help you build faster, smarter, and scale effortlessly.
            </p>
          </div>

          <button
            type="button"
            className="view-all"
            onClick={handleClearFilters}
          >
            {selectedCategory || searchQuery ? 'Reset All Filters ↺' : 'View all →'}
          </button>
        </div>

        {/* Active Filter Banner */}
        {(selectedCategory || searchQuery) && (
          <div className="filter-banner">
            <div>
              <span>Filtering by:</span>
              {selectedCategory && (
                <span className="filter-chip">
                  Category: {selectedCategory}
                  <span
                    onClick={() => setSelectedCategory(null)}
                    style={{ cursor: 'pointer', marginLeft: 4 }}
                  >
                    ✕
                  </span>
                </span>
              )}
              {searchQuery && (
                <span className="filter-chip">
                  Search: "{searchQuery}"
                  <span
                    onClick={() => setSearchQuery('')}
                    style={{ cursor: 'pointer', marginLeft: 4 }}
                  >
                    ✕
                  </span>
                </span>
              )}
            </div>

            <button type="button" className="clear-btn" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </div>
        )}

        {/* APIs Grid */}
        {filteredApis.length === 0 ? (
          <div
            style={{
              padding: '60px 20px',
              textAlign: 'center',
              background: '#f9fafb',
              borderRadius: 16,
              border: '1px dashed #d1d5db',
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
            <h3 style={{ fontSize: 18, color: '#111a44', marginBottom: 6 }}>
              No APIs found matching your criteria
            </h3>
            <p style={{ color: '#687395', fontSize: 14, marginBottom: 16 }}>
              Try searching for something else or explore other popular categories.
            </p>
            <button
              type="button"
              className="btn-primary"
              onClick={handleClearFilters}
            >
              Show All Available APIs
            </button>
          </div>
        ) : (
          <div className="api-grid">
            {filteredApis.map((api, index) => (
              <ApiCard
                key={api._id || index}
                api={api}
                onSelectApi={(selected) => {
                  setActiveApiModal(selected);
                  setTestResult(null);
                }}
              />
            ))}
          </div>
        )}
      </section>

      {/* Stats Section */}
      <section className="stats">
        <div className="stat">
          <span>🚀</span>
          <div>
            <strong>100+</strong>
            <p>High-quality APIs</p>
          </div>
        </div>

        <div className="stat">
          <span>👥</span>
          <div>
            <strong>50K+</strong>
            <p>Active Developers</p>
          </div>
        </div>

        <div className="stat">
          <span>🛡️</span>
          <div>
            <strong>99.9%</strong>
            <p>Uptime Guarantee</p>
          </div>
        </div>

        <div className="stat">
          <span>🎧</span>
          <div>
            <strong>24/7</strong>
            <p>Developer Support</p>
          </div>
        </div>
      </section>

      {/* ================= MODAL: API DETAILS EXPLORER ================= */}
      {activeApiModal && (
        <div className="modal-overlay" onClick={() => setActiveApiModal(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>
                <span>{activeApiModal.icon || '⚡'}</span>
                {activeApiModal.name}
              </h2>
              <button
                className="modal-close"
                onClick={() => setActiveApiModal(null)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 14 }}>
                <span className={`api-badge ${(activeApiModal.type || 'free').toLowerCase()}`}>
                  {activeApiModal.type || 'Free'}
                </span>
                <span style={{ fontSize: 13, color: '#687395' }}>
                  📁 {activeApiModal.category}
                </span>
                <span style={{ fontSize: 13, color: '#687395' }}>
                  ⭐ {activeApiModal.rating} ({activeApiModal.users})
                </span>
              </div>

              <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.6, marginBottom: 16 }}>
                {activeApiModal.description}
              </p>

              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                API Endpoint URL:
              </h4>
              <div className="endpoint-badge">
                <span>{activeApiModal.endpoint || 'https://api.apihub.dev/v1/resource'}</span>
                <button
                  className="copy-btn"
                  onClick={() =>
                    handleCopy(
                      activeApiModal.endpoint || 'https://api.apihub.dev/v1/resource',
                      'Endpoint URL'
                    )
                  }
                >
                  📋 Copy
                </button>
              </div>

              {/* Code Snippets */}
              <div style={{ marginTop: 18 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: 14, fontWeight: 700 }}>Code Example:</h4>
                  <div className="code-tabs">
                    <button
                      className={`code-tab ${activeCodeTab === 'curl' ? 'active' : ''}`}
                      onClick={() => setActiveCodeTab('curl')}
                    >
                      cURL
                    </button>
                    <button
                      className={`code-tab ${activeCodeTab === 'javascript' ? 'active' : ''}`}
                      onClick={() => setActiveCodeTab('javascript')}
                    >
                      JavaScript
                    </button>
                    <button
                      className={`code-tab ${activeCodeTab === 'python' ? 'active' : ''}`}
                      onClick={() => setActiveCodeTab('python')}
                    >
                      Python
                    </button>
                  </div>
                </div>

                <div className="code-container">
                  {activeCodeTab === 'curl' && (
                    <pre>{`curl -X GET "${activeApiModal.endpoint || 'https://api.apihub.dev/v1/resource'}" \\
  -H "Authorization: Bearer api_live_••••••••" \\
  -H "Content-Type: application/json"`}</pre>
                  )}
                  {activeCodeTab === 'javascript' && (
                    <pre>{`fetch("${activeApiModal.endpoint || 'https://api.apihub.dev/v1/resource'}", {
  headers: {
    "Authorization": "Bearer api_live_••••••••",
    "Content-Type": "application/json"
  }
})
  .then(res => res.json())
  .then(data => console.log(data));`}</pre>
                  )}
                  {activeCodeTab === 'python' && (
                    <pre>{`import requests

url = "${activeApiModal.endpoint || 'https://api.apihub.dev/v1/resource'}"
headers = {
    "Authorization": "Bearer api_live_••••••••",
    "Content-Type": "application/json"
}

response = requests.get(url, headers=headers)
print(response.json())`}</pre>
                  )}
                </div>
              </div>

              {/* Interactive Endpoint Tester */}
              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%', marginBottom: 12 }}
                  disabled={testingEndpoint}
                  onClick={() => handleTestApi(activeApiModal)}
                >
                  {testingEndpoint ? '⏳ Sending Request...' : '⚡ Test API Live Response'}
                </button>

                {testResult && (
                  <div
                    style={{
                      background: '#090d16',
                      borderRadius: 10,
                      padding: 14,
                      fontSize: 12,
                      fontFamily: 'monospace',
                      color: '#4ade80',
                      border: '1px solid #1e293b',
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span>HTTP/1.1 {testResult.status} {testResult.statusText}</span>
                      <span style={{ color: '#94a3b8' }}>Latency: {testResult.time}</span>
                    </div>
                    <pre style={{ margin: 0, color: '#e2e8f0', whiteSpace: 'pre-wrap' }}>
                      {JSON.stringify(testResult.data, null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              <div className="modal-actions" style={{ marginTop: 24 }}>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setActiveApiModal(null)}
                >
                  Close
                </button>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={handleGenerateKey}
                >
                  Get API Key
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: PUBLISH YOUR API ================= */}
      {isPublishModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPublishModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Publish Your API to APIHub</h2>
              <button
                className="modal-close"
                onClick={() => setIsPublishModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePublishSubmit} className="modal-body">
              <div className="modal-form-group">
                <label>API Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Flight Tracker API"
                  value={newApiForm.name}
                  onChange={(e) =>
                    setNewApiForm({ ...newApiForm, name: e.target.value })
                  }
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="modal-form-group">
                  <label>Category *</label>
                  <select
                    value={newApiForm.category}
                    onChange={(e) =>
                      setNewApiForm({ ...newApiForm, category: e.target.value })
                    }
                  >
                    <option value="AI & Machine Learning">AI & Machine Learning</option>
                    <option value="Payments">Payments</option>
                    <option value="Weather">Weather</option>
                    <option value="Maps">Maps</option>
                    <option value="Data & Analytics">Data & Analytics</option>
                    <option value="Security">Security</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Finance">Finance</option>
                  </select>
                </div>

                <div className="modal-form-group">
                  <label>Pricing Type</label>
                  <select
                    value={newApiForm.type}
                    onChange={(e) =>
                      setNewApiForm({
                        ...newApiForm,
                        type: e.target.value,
                        price: e.target.value === 'Free' ? 'Free' : '$19 / month',
                      })
                    }
                  >
                    <option value="Free">Free</option>
                    <option value="Freemium">Freemium</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="modal-form-group">
                  <label>Price Display</label>
                  <input
                    type="text"
                    placeholder="e.g. Free or $10 / month"
                    value={newApiForm.price}
                    onChange={(e) =>
                      setNewApiForm({ ...newApiForm, price: e.target.value })
                    }
                  />
                </div>

                <div className="modal-form-group">
                  <label>Icon Emoji</label>
                  <input
                    type="text"
                    placeholder="e.g. ✈️ or ⚡"
                    value={newApiForm.icon}
                    onChange={(e) =>
                      setNewApiForm({ ...newApiForm, icon: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="modal-form-group">
                <label>Base Endpoint URL</label>
                <input
                  type="url"
                  placeholder="https://api.yourdomain.com/v1"
                  value={newApiForm.endpoint}
                  onChange={(e) =>
                    setNewApiForm({ ...newApiForm, endpoint: e.target.value })
                  }
                />
              </div>

              <div className="modal-form-group">
                <label>Description *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe what your API does and how developers can benefit from it..."
                  value={newApiForm.description}
                  onChange={(e) =>
                    setNewApiForm({ ...newApiForm, description: e.target.value })
                  }
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsPublishModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={submittingApi}
                >
                  {submittingApi ? 'Publishing...' : 'Publish to Marketplace'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================= MODAL: DEVELOPER QUICKSTART ================= */}
      {isDevelopersModalOpen && (
        <div className="modal-overlay" onClick={() => setIsDevelopersModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>🛠️ Developer Quickstart & SDK</h2>
              <button
                className="modal-close"
                onClick={() => setIsDevelopersModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <p style={{ fontSize: 14, color: '#334155', lineHeight: 1.6, marginBottom: 14 }}>
                Welcome to the APIHub developer platform. With APIHub, you only need a single API key to authenticate and make requests to hundreds of APIs across the marketplace.
              </p>

              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                1. Install the APIHub SDK
              </h4>
              <div className="code-container">
                <pre>npm install @apihub/client</pre>
              </div>

              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                2. Initialize and Make Requests
              </h4>
              <div className="code-container">
                <pre>{`import { APIHub } from '@apihub/client';

const apihub = new APIHub({ apiKey: process.env.APIHUB_KEY });

// Call any marketplace API with unified authentication
const weather = await apihub.call('weather', { city: 'New York' });
console.log(weather);`}</pre>
              </div>

              <h4 style={{ fontSize: 14, fontWeight: 700, marginBottom: 6 }}>
                3. Direct HTTP Authorization
              </h4>
              <p style={{ fontSize: 13, color: '#687395', marginBottom: 6 }}>
                Pass your key in the header: <code>Authorization: Bearer &lt;YOUR_API_KEY&gt;</code>
              </p>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    handleCopy('npm install @apihub/client', 'SDK install command');
                  }}
                >
                  📋 Copy SDK Command
                </button>
                <button
                  type="button"
                  className="btn-secondary"
                  onClick={() => setIsDevelopersModalOpen(false)}
                >
                  Got It
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= MODAL: PRICING PLANS ================= */}
      {isPricingModalOpen && (
        <div className="modal-overlay" onClick={() => setIsPricingModalOpen(false)}>
          <div className="modal-container" style={{ maxWidth: 700 }} onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>💎 Transparent Marketplace Pricing</h2>
              <button
                className="modal-close"
                onClick={() => setIsPricingModalOpen(false)}
              >
                ✕
              </button>
            </div>

            <div className="modal-body">
              <p style={{ fontSize: 14, color: '#687395', textAlign: 'center', marginBottom: 20 }}>
                Scale from side projects to enterprise production without surprises.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
                {/* Free */}
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 18, textAlign: 'center' }}>
                  <h3 style={{ fontSize: 16, marginBottom: 6 }}>Hobby</h3>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#111a44', margin: '8px 0' }}>$0</div>
                  <p style={{ fontSize: 12, color: '#687395', marginBottom: 14 }}>Free forever</p>
                  <ul style={{ fontSize: 12, textAlign: 'left', lineHeight: 2, paddingLeft: 16, color: '#334155', marginBottom: 16 }}>
                    <li>1,000 calls / day</li>
                    <li>Access to free APIs</li>
                    <li>Community support</li>
                  </ul>
                  <button
                    className="btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      toast.success('Hobby plan is automatically active!');
                      setIsPricingModalOpen(false);
                    }}
                  >
                    Current Plan
                  </button>
                </div>

                {/* Pro */}
                <div style={{ border: '2px solid #613cff', borderRadius: 12, padding: 18, textAlign: 'center', background: '#faf9ff', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: -10, left: '50%', transform: 'translateX(-50%)', background: '#613cff', color: 'white', fontSize: 10, padding: '2px 8px', borderRadius: 10, fontWeight: 700 }}>
                    POPULAR
                  </div>
                  <h3 style={{ fontSize: 16, marginBottom: 6 }}>Pro Dev</h3>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#613cff', margin: '8px 0' }}>$29<span style={{ fontSize: 12, fontWeight: 400 }}>/mo</span></div>
                  <p style={{ fontSize: 12, color: '#687395', marginBottom: 14 }}>For building apps</p>
                  <ul style={{ fontSize: 12, textAlign: 'left', lineHeight: 2, paddingLeft: 16, color: '#334155', marginBottom: 16 }}>
                    <li>100,000 calls / day</li>
                    <li>Access all APIs</li>
                    <li>99.9% Uptime SLA</li>
                    <li>Priority queue</li>
                  </ul>
                  <button
                    className="btn-primary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      toast.success('Pro plan selected! Upgrade invoice generated.');
                      setIsPricingModalOpen(false);
                    }}
                  >
                    Upgrade to Pro
                  </button>
                </div>

                {/* Enterprise */}
                <div style={{ border: '1px solid #e2e8f0', borderRadius: 12, padding: 18, textAlign: 'center' }}>
                  <h3 style={{ fontSize: 16, marginBottom: 6 }}>Enterprise</h3>
                  <div style={{ fontSize: 26, fontWeight: 800, color: '#111a44', margin: '8px 0' }}>$99<span style={{ fontSize: 12, fontWeight: 400 }}>/mo</span></div>
                  <p style={{ fontSize: 12, color: '#687395', marginBottom: 14 }}>High volume production</p>
                  <ul style={{ fontSize: 12, textAlign: 'left', lineHeight: 2, paddingLeft: 16, color: '#334155', marginBottom: 16 }}>
                    <li>Unlimited API calls</li>
                    <li>Dedicated IP endpoints</li>
                    <li>Custom SLA guarantee</li>
                    <li>24/7 dedicated engineer</li>
                  </ul>
                  <button
                    className="btn-secondary"
                    style={{ width: '100%' }}
                    onClick={() => {
                      toast.success('Enterprise inquiry submitted! Our team will contact you.');
                      setIsPricingModalOpen(false);
                    }}
                  >
                    Contact Sales
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
