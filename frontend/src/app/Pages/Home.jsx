import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ApiCard from "../components/ApiCard";

const featuredApis = [
  {
    icon: "🌦️",
    name: "Weather API",
    category: "Weather / Data",
    rating: "4.8",
    users: "5.2k users",
    description: "Get real-time weather data, forecasts and historical information.",
    price: "Free",
    type: "Free",
  },
  {
    icon: "🤖",
    name: "AI Image Generator",
    category: "AI / Image Generation",
    rating: "4.9",
    users: "12.4k users",
    description: "Generate high-quality images using powerful AI technology.",
    price: "$15 / month",
    type: "Paid",
  },
  {
    icon: "💱",
    name: "Currency API",
    category: "Finance / Currency",
    rating: "4.7",
    users: "8.8k users",
    description: "Get real-time currency exchange rates and historical data.",
    price: "Free / $9.99",
    type: "Freemium",
  },
  {
    icon: "📍",
    name: "Maps API",
    category: "Maps / Location",
    rating: "4.6",
    users: "6.1k users",
    description: "Integrate maps, geocoding and location services into your app.",
    price: "$12 / month",
    type: "Paid",
  },
];

function Home() {
  return (
    <div className="app">
      <Navbar />

      <Hero />

      <Categories />

      <section className="featured-section">
        <div className="section-heading">
          <div>
            <h2>Featured APIs</h2>
            <p>Handpicked APIs to help you build faster and smarter.</p>
          </div>

          <button className="view-all">
            View all →
          </button>
        </div>

        <div className="api-grid">
          {featuredApis.map((api, index) => (
            <ApiCard key={index} api={api} />
          ))}
        </div>
      </section>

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
    </div>
  );
}

export default Home;