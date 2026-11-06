import Link from "next/link";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <div className="logo-icon">✦</div>
        <span>APIHub</span>
      </div>

      <div className="nav-links">
        <a className="active" href="/">Home</a>
        <a href="#">Explore</a>
        <a href="#">Categories</a>
        <a href="#">Developers</a>
        <a href="#">Pricing</a>
      </div>

      <div className="nav-actions">

        <button className="search-icon">
          🔍
        </button>

        
        <Link href="/login" className="login-btn">Login</Link>
        <button className="get-started">
          Get Started
        </button>

      </div>
      

    </nav>
  );
}

export default Navbar;