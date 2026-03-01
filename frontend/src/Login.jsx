import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const API_BASE = 'http://localhost:5000';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate(); // For redirecting after login

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      const res = await fetch(`${API_BASE}/api/user/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      
      if (res.ok) {
        setMessage('Login successful!');
        // 1. Save the token to localStorage
        localStorage.setItem('token', data.token);
        
        // 2. Redirect to your main app page (e.g., /dashboard)
        setTimeout(() => navigate('/dashboard'), 1000); 
      } else {
        setMessage(data.message || 'Error occurred');
      }
    } catch (err) {
      setMessage('Network error');
    }
  };

  return (
    <div style={{ maxWidth: 400, margin: '40px auto', padding: 20, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 12 }}>
          <input
            type="email" // Changed to email type for native validation
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <div style={{ marginBottom: 12 }}>
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            style={{ width: '100%', padding: 8 }}
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: 10 }}>
          Login
        </button>
      </form>
    <div style={{ margin: '16px 0', color: message === 'Login successful!' ? 'green' : 'red' }}>{message}</div>      
      {/* Changed to Link to prevent full page reload */}
      <Link to="/register" style={{ display: 'block', textAlign: 'center', marginTop: 8 }}>
        Need an account? Register
      </Link>
    </div>
  );
}