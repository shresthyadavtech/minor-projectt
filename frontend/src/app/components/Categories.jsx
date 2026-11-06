const categories = [
  {
    icon: "🤖",
    name: "AI & Machine Learning",
    count: "48 APIs",
  },
  {
    icon: "💳",
    name: "Payments",
    count: "32 APIs",
  },
  {
    icon: "🌦️",
    name: "Weather",
    count: "18 APIs",
  },
  {
    icon: "📍",
    name: "Maps",
    count: "26 APIs",
  },
  {
    icon: "📊",
    name: "Data & Analytics",
    count: "41 APIs",
  },
  {
    icon: "🛡️",
    name: "Security",
    count: "22 APIs",
  },
  {
    icon: "🔗",
    name: "Social Media",
    count: "17 APIs",
  },
  {
    icon: "💰",
    name: "Finance",
    count: "29 APIs",
  },
];

function Categories() {
  return (
    <section className="categories-section">

      <div className="section-heading">

        <div>
          <h2>Popular Categories</h2>
          <p>
            Browse through different categories and find
            the perfect API for your needs.
          </p>
        </div>

        <button className="view-all">
          View all →
        </button>

      </div>

      <div className="category-grid">

        {categories.map((category, index) => (

          <div className="category-card" key={index}>

            <div className="category-icon">
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>{category.count}</p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Categories;