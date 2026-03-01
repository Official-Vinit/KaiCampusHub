import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, User, GraduationCap } from "lucide-react";
import "./Auth.css";

const API_BASE = "http://localhost:5000";

const SignupPage = () => {
    const [form, setForm] = useState({ name: "", email: "", password: "" });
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
            const res = await fetch(`${API_BASE}/api/user/register`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });
            const data = await res.json();
            if (res.ok) {
                localStorage.setItem("token", data.token);
                setMessage({ text: "Account created! Redirecting...", type: "success" });
                setTimeout(() => navigate("/"), 1200);
            } else {
                setMessage({ text: data.message || "Registration failed", type: "error" });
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
                    <h1>Join Campus Hub</h1>
                    <p>Create your account and get instant access to everything happening on campus.</p>
                    <ul className="brand-features">
                        <li><span className="feature-dot" /> Personalized event recommendations</li>
                        <li><span className="feature-dot" /> One-click club registration</li>
                        <li><span className="feature-dot" /> Stay updated with notifications</li>
                    </ul>
                </div>
            </div>

            {/* ---- Right form panel ---- */}
            <div className="auth-form-side">
                <div className="auth-card">
                    <h2>Create Account</h2>
                    <p className="auth-subtext">Get started with Campus Hub today</p>

                    {message.text && (
                        <div className={`auth-message ${message.type}`}>{message.text}</div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <div className="input-wrapper">
                                <User size={18} className="input-icon" />
                                <input
                                    type="text"
                                    name="name"
                                    placeholder="John Doe"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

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
                                    placeholder="Min 6 characters"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    minLength={6}
                                />
                            </div>
                        </div>

                        <button type="submit" className="auth-btn" disabled={loading}>
                            {loading ? "Creating account..." : "Create Account"}
                        </button>
                    </form>

                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default SignupPage;