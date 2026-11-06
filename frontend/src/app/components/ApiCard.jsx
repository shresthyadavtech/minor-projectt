function ApiCard({ api }) {
  return (
    <div className="api-card">

      <div className="api-top">

        <div className="api-icon">
          {api.icon}
        </div>

        <span className={`api-badge ${api.type.toLowerCase()}`}>
          {api.type}
        </span>

      </div>

      <h3>{api.name}</h3>

      <p className="api-category">
        {api.category}
      </p>

      <div className="rating">
        ⭐ {api.rating}
        <span>({api.users})</span>
      </div>

      <p className="description">
        {api.description}
      </p>

      <div className="api-bottom">

        <strong>
          {api.price}
        </strong>

        <button>
          View API →
        </button>

      </div>

    </div>
  );
}

export default ApiCard;