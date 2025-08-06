 import React, { useState } from 'react';
import './Navbar.css';

const NavbarDemo = () => {
  const [showCode, setShowCode] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');

  const codeString = `<nav class="custom-navbar">
  <div class="logo">MyLogo</div>
  <ul class="nav-links">
    <li>Home</li>
    <li>About</li>
    <li>Projects</li>
    <li>Contact</li>
  </ul>
</nav>`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    } catch (err) {
      setCopySuccess('Failed to copy!');
    }
  };

  return (
    <div className="component-container">
      <h2>Navbar Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Hide Code' : 'View Code'}
      </button>

      <div style={{ marginTop: '10px' }}>
        <nav className="custom-navbar">
          <div className="logo">MyLogo</div>
          <ul className="nav-links">
            <li>Home</li>
            <li>About</li>
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </nav>
      </div>

      {showCode && (
        <div className="code-block">
          <pre>{codeString}</pre>
          <button className="copy-btn" onClick={handleCopy}>
            Copy
          </button>
          {copySuccess && (
            <span className="copy-success">{copySuccess}</span>
          )}
        </div>
      )}
    </div>
  );
};

export default NavbarDemo;
