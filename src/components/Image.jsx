import React, { useState } from 'react';
// import './Image.css';

const ImageDemo = () => {
  const [showCode, setShowCode] = useState(false);
  const [copySuccess, setCopySuccess] = useState('');

  const codeString = `<img src="https://via.placeholder.com/300x200" alt="Sample Image" class="custom-image" />`;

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
      <h2>Image Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? 'Hide Code' : 'View Code'}
      </button>

      <div style={{ marginTop: '20px' }}>
        <img
          src="https://via.placeholder.com/300x200"
          alt="Sample"
          className="custom-image"
        />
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

export default ImageDemo;
