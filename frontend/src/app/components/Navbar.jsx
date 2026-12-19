'use client';
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import toast from 'react-hot-toast';

function Navbar({ onOpenDevelopers, onOpenPricing, onFocusSearch }) {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = () => {
      try {
        const stored = localStorage.getItem('user');
        if (stored) {
          setCurrentUser(JSON.parse(stored));
        } else {
          setCurrentUser(null);
        }
      } catch (err) {
        console.error('Error reading auth state:', err);
      }
    };

    checkAuth();
    // Listen for storage events across tabs or local changes
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('user');
    setCurrentUser(null);
    toast.success('Logged out successfully');
  };

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        <div className="logo-icon">✦</div>
        <span>APIHub</span>
      </Link>

      <div className="nav-links">
        <Link className="active" href="/">
          Home
        </Link>
        <a
          href="#explore"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('explore');
          }}
        >
          Explore
        </a>
        <a
          href="#categories"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('categories');
          }}
        >
          Categories
        </a>
        <a
          href="#developers"
          onClick={(e) => {
            e.preventDefault();
            onOpenDevelopers?.();
          }}
        >
          Developers
        </a>
        <a
          href="#pricing"
          onClick={(e) => {
            e.preventDefault();
            onOpenPricing?.();
          }}
        >
          Pricing
        </a>
      </div>

      <div className="nav-actions">
        <button
          className="search-icon"
          title="Search APIs"
          onClick={() => onFocusSearch?.()}
        >
          🔍
        </button>

        {currentUser ? (
          <div className="user-profile-badge">
            <span className="user-avatar">👤</span>
            <span className="user-name">
              {currentUser.name || currentUser.email?.split('@')[0]}
            </span>
            <button
              onClick={handleLogout}
              className="logout-btn"
              title="Sign Out"
            >
              Logout
            </button>
          </div>
        ) : (
          <>
            <Link href="/login" className="login-btn">
              Login
            </Link>
            <Link href="/signup" className="get-started">
              Get Started
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
