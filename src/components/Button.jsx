 import React, { useState } from 'react';
import './Button.css';

const ButtonDemo = () => {
  const [showCode, setShowCode] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');

  const codeString = `<button class="custom-btn">
  Click Me
</button>`;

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
      <h2>Button Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Hide Code' : 'View Code'}
      </button>

      <div style={{ marginTop: '10px' }}>
        <button className="custom-btn">Click Me</button>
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

export default ButtonDemo;
