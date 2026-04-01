import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  const btnStyle = {
    padding: '10px 20px',
    borderRadius: '8px',
    color: 'white',
    textDecoration: 'none',
    margin: '10px',
    display: 'inline-block',
    fontWeight: 'bold'
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <Link to="/" style={{ ...btnStyle, backgroundColor: '#3b82f6' }}>Home</Link>
      <Link to="/about" style={{ ...btnStyle, backgroundColor: '#22c55e' }}>About</Link>
      <Link to="/contact" style={{ ...btnStyle, backgroundColor: '#a855f7' }}>Contact</Link>
    </div>
  );
}

export default Navbar;