 import React from "react";
import { Link } from "react-router-dom";
import "./Dashboard.css";

const components = [
  { name: "Navbar", path: "/components/navbar" },
  { name: "Button", path: "/components/button" },
  { name: "Form", path: "/components/form" },
  { name: "Footer", path: "/components/footer" },
  {name : "Table", path:"/components/table"},
  {name:"Image",path:"/components/image"},
];

export default function Dashboard() {
  return (
    <div className="explore-page">
      <h1 className="explore-title">React Components</h1>
      <div className="component-grid">
        {components.map((comp, index) => (
          <Link to={comp.path} key={index} className="component-card">
            <h2>{comp.name}</h2>
            <p>Click to View</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
