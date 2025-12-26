// src/components/Navbar.tsx
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <div className="header">
      <div className="logo-section">
        <div className="logo-box">LB</div>
        <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Library Manager</h3>
            <span style={{ fontSize: '0.8rem', color: '#888' }}>React • Vite Frontend • Friendly UI</span>
        </div>
      </div>
      <div className="nav-links">
        <Link to="/">Books</Link>
        <Link to="/add">Add Book</Link>
      </div>
    </div>
  );
};

export default Navbar;