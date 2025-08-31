import React, { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="logo">WHICH MANUKA IS FOR ME?</div>
      <button
        className="hamburger"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        ☰
      </button>
      <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <li><a href="#shop">Shop</a></li>
        <li><a href="#explore">Explore</a></li>
        <h1 className='head'>NEW ZEALAND HONEY CO.</h1>
        <li><a href="#about">About</a></li>
        <li><a href="#rewards">Rewards</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Navbar;
