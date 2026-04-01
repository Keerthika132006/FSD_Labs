import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Contact from './components/Contact';

function App() {
  return (
    <Router>
      <div style={{ textAlign: 'center', marginTop: '30px' }}>
        
        {/* Title */}
        <h1>Lab 02: React Navigation</h1>
        <p style={{ color: 'gray' }}>
          Switch between components using React Router
        </p>

        {/* Navbar Buttons */}
        <Navbar />

        {/* Info Box */}
        <div style={{
          margin: '20px auto',
          padding: '10px',
          width: '70%',
          backgroundColor: '#e0ecff',
          borderLeft: '5px solid blue',
          textAlign: 'left'
        }}>
          <strong>Lab Task:</strong> Click the buttons above. Notice how the URL changes without the page refreshing.
        </div>

        <hr style={{ width: '80%' }} />

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>

        {/* Footer / Concept Recap */}
        <div style={{ textAlign: 'left', width: '70%', margin: '20px auto' }}>
          <h3>Quick Concept Recap:</h3>
          <ul>
            <li><b>BrowserRouter:</b> Keeps your UI in sync with the URL.</li>
            <li><b>Routes & Route:</b> Map a specific path to a component.</li>
            <li><b>Link:</b> Used instead of &lt;a&gt; tags to prevent full page reloads.</li>
          </ul>
        </div>

      </div>
    </Router>
  );
}

export default App;