import React, { useState } from "react";
import "./Footer.css";

const codeString = `<footer class="footer">
  <p>© 2025 Your Company. All rights reserved.</p>
</footer>`;

const FooterDemo = () => {
  const [showCode, setShowCode] = useState(false);
  const [copySuccess, setCopySuccess] = useState("");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeString);
      setCopySuccess("Copied!");
      setTimeout(() => setCopySuccess(""), 2000);
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };

  return (
    <div className="component-container">
      <h2>Footer Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? "Hide Code" : "View Code"}
      </button>

      <div className="footer-preview">
        <footer className="footer">
          <p>© 2025 Your Company. All rights reserved.</p>
        </footer>
      </div>

      {showCode && (
        <div className="code-block">
          <pre>{codeString}</pre>
          <button className="copy-btn" onClick={handleCopy}>Copy</button>
          {copySuccess && <span className="copy-success">{copySuccess}</span>}
        </div>
      )}
    </div>
  );
};

export default FooterDemo;
