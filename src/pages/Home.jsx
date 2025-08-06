// pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import './Home.css';

function Home() {
    const navigate = useNavigate();

    return (
        <div className="homepage">
            <h1 className="title">Pixel~UI</h1>
            <p className="tagline">A modern, lightweight & customizable React component library</p>
            <p className="description">
                Build beautiful, responsive web apps faster with ready-to-use UI components.
                Designed for developers who want flexibility and performance.
            </p>
            <button className="btn" onClick={() => navigate("/dashboard")}>Explore Components</button>
        </div>
    );
}

export default Home;
