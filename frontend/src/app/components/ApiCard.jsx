'use client';
import React from 'react';

function ApiCard({ api, onSelectApi }) {
  const badgeClass = (api.type || 'free').toLowerCase();

  return (
    <div className="api-card">
      <div className="api-top">
        <div className="api-icon">
          {api.icon || '⚡'}
        </div>

        <span className={`api-badge ${badgeClass}`}>
          {api.type || 'Free'}
        </span>
      </div>

      <h3>{api.name}</h3>

      <p className="api-category">
        {api.category}
      </p>

      <div className="rating">
        ⭐ {api.rating || '4.8'}
        <span> ({api.users || '1.2k users'})</span>
      </div>

      <p className="description">
        {api.description}
      </p>

      <div className="api-bottom">
        <strong>
          {api.price || 'Free'}
        </strong>

        <button
          type="button"
          onClick={() => onSelectApi?.(api)}
          title="Explore endpoint and code snippets"
        >
          View API →
        </button>
      </div>
    </div>
  );
}

export default ApiCard;
