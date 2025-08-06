import React, { useState } from "react";
import "./Table.css";

const TableDemo = () => {
  const [showCode, setShowCode] = useState(false);
  const [copySuccess, setCopySuccess] = useState("");

  const codeString = `<table class="demo-table">
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>Profession</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Saniya</td>
      <td>22</td>
      <td>Developer</td>
    </tr>
    <tr>
      <td>Amit</td>
      <td>25</td>
      <td>Designer</td>
    </tr>
    <tr>
      <td>Riya</td>
      <td>24</td>
      <td>Tester</td>
    </tr>
  </tbody>
</table>`;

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
      <h2>Table Component</h2>

      <button className="view-btn" onClick={() => setShowCode(!showCode)}>
        {showCode ? "Hide Code" : "View Code"}
      </button>

      <div style={{ marginTop: "10px" }}>
        <table className="demo-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Age</th>
              <th>Profession</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Priya</td>
              <td>17</td>
              <td>Developer</td>
            </tr>
            <tr>
              <td>Amit</td>
              <td>25</td>
              <td>Designer</td>
            </tr>
            <tr>
              <td>Riya</td>
              <td>24</td>
              <td>Tester</td>
            </tr>
          </tbody>
        </table>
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

export default TableDemo;
