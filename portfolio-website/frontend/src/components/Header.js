import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css'; // We will create this file next

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <Link to="/" className="logo">My Portfolio</Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/blog">Blog</Link></li>
          <li><Link to="/projects">Projects</Link></li>
          <li><Link to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;