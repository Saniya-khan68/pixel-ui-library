import React, { useState } from "react";
import "./Form.css";

const codeString = `<form class="form">
  <label>
    Name:
    <input type="text" placeholder="Enter your name" />
  </label>
  <label>
    Email:
    <input type="email" placeholder="Enter your email" />
  </label>
  <button type="submit">Submit</button>
</form>`;

const FormDemo = () => {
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
      <h2>Form Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? "Hide Code" : "View Code"}
      </button>

      <div className="form-preview">
        <form className="form">
          <label>
            Name:
            <input type="text" placeholder="Enter your name" />
          </label>
          <label>
            Email:
            <input type="email" placeholder="Enter your email" />
          </label>
          <button type="submit">Submit</button>
        </form>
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

export default FormDemo;
