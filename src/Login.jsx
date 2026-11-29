
import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./Login.css";

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    async function handleLogin(e) {
        e.preventDefault();

        if (email === "" || password === "") {
            setError("Please fill all the fields");
        }
        else if (!email.includes("@") || !email.includes(".")) {
            setError("Please enter a valid email");
        }
        else if (password.length < 6) {
            setError("Password must be at least 6 characters");
        }
        else {
            try {
                const response = await axios.post(
                    "https://miora-backend-sbkp.onrender.com/login",
                    {
                        email: email,
                        password: password
                    }
                );

                setError(response.data.message);
                navigate("/dashboard");
            }
            catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Unable to connect to backend"
                );
            }
        }
    }

    return (
        <div className="login-container">
            <div className="login-card">

                <h1 className="logo">miora<span>.</span></h1>
                <p className="tagline">A little music. A little mood.</p>

                <h2>Welcome back</h2>
                <p className="login-text">Sign in to your music space</p>

                <form onSubmit={handleLogin}>

                    <label>Email</label>
                    <input
                        type="text"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button type="submit">Login</button>

                    {error && <p className="error-message">{error}</p>}

                </form>
            </div>
        </div>
    );
}

export default Login;
