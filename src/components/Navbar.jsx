import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">💳 Fraud Detector</div>
      <div className="navbar-links">
        <Link to="/">Dataset</Link>
        <Link to="/supervised">Supervisado</Link>
        <Link to="/unsupervised">No Supervisado</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/storytelling">Storytelling</Link>
      </div>
    </nav>
  );
}
