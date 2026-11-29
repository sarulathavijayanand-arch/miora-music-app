import React from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();
    return (
        <div className="dashboard-container">

            <nav className="navbar">
                <h1 className="dashboard-logo">miora<span>.</span></h1>
                <button onClick={() => navigate("/")}>Logout</button>
            </nav>

            <div className="welcome-section">
                <h2>Welcome to Miora!</h2>
                <p>Your music journey starts here.</p>
            </div>

            <div className="music-section">
                <h3>Music makes every moment special.</h3>
                <p>Discover your mood through music.</p>
            </div>

        </div>
    );
}

export default Dashboard;
