import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, GraduationCap } from "lucide-react";
import "./Auth.css";

const API_BASE = "http://localhost:5000";

const LoginPage = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [message, setMessage] = useState({ text: "", type: "" });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage({ text: "", type: "" });
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/api/user/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem("token", data.token);
                setMessage({ text: "Login successful! Redirecting...", type: "success" });
                setTimeout(() => navigate("/"), 1200);
            } else {
                setMessage({ text: data.message || "Invalid credentials", type: "error" });
            }
        } catch {
            setMessage({ text: "Network error. Please try again.", type: "error" });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-wrapper">
            {/* ---- Left branding panel ---- */}
            <div className="auth-brand">
                <div className="brand-content">
                    <div className="brand-icon">
                        <GraduationCap size={40} />
                    </div>
                    <h1>Campus Hub</h1>
                    <p>Your all-in-one platform for campus life — clubs, events, and community at your fingertips.</p>
                    <ul className="brand-features">
                        <li><span className="feature-dot" /> Discover & join campus clubs</li>
                        <li><span className="feature-dot" /> Never miss an event again</li>
                        <li><span className="feature-dot" /> Connect with your community</li>
                    </ul>
                </div>
            </div>

            {/* ---- Right form panel ---- */}
            <div className="auth-form-side">
                <div className="auth-card">
                    <h2>Welcome Back</h2>
                    <p className="auth-subtext">Sign in to continue to Campus Hub</p>

                    {message.text && (
                        <div className={`auth-message ${message.type}`}>{message.text}</div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={18} className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="you@example.com"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <Lock size={18} className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    placeholder="Enter your password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className="auth-btn" disabled={loading}>
                            {loading ? "Signing in..." : "Sign In"}
                        </button>
                    </form>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/signup">Create one</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default LoginPage;