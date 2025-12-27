import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      if (response.data.success) {
        login(response.data.user, response.data.token);
        navigate('/dashboard');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-banner">
          <h2 className="auth-title">SIGN IN</h2>
        </div>
        
        <div className="auth-avatar">
          <svg width="100" height="100" viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="48" fill="none" stroke="#8A9BA8" strokeWidth="3"/>
            <circle cx="50" cy="40" r="15" fill="#8A9BA8"/>
            <path d="M50 60C38 60 28 67 28 76C28 76 28 82 50 82C72 82 72 76 72 76C72 67 62 60 50 60Z" fill="#8A9BA8"/>
          </svg>
        </div>

        <div className="auth-waves">
          <svg width="100%" height="40" viewBox="0 0 400 40" preserveAspectRatio="none">
            <path d="M0,20 Q100,10 200,20 T400,20 L400,40 L0,40 Z" fill="#1E2A38" opacity="0.5"/>
            <path d="M0,25 Q100,15 200,25 T400,25 L400,40 L0,40 Z" fill="#1E2A38" opacity="0.3"/>
          </svg>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <div className="input-wrapper">
              <svg className="input-icon" width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M10 10C11.3807 10 12.5 8.88071 12.5 7.5C12.5 6.11929 11.3807 5 10 5C8.61929 5 7.5 6.11929 7.5 7.5C7.5 8.88071 8.61929 10 10 10Z" fill="#C0C8D0"/>
                <path d="M10 11.25C7.92893 11.25 6.25 12.9289 6.25 15V16.25H13.75V15C13.75 12.9289 12.0711 11.25 10 11.25Z" fill="#C0C8D0"/>
              </svg>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="username"
                className="auth-input"
              />
            </div>
          </div>

          <div className="form-group">
            <div className="input-wrapper">
              <svg className="input-icon" width="18" height="18" viewBox="0 0 20 20" fill="none">
                <path d="M15 8.33333V6.66667C15 4.08934 12.9107 2 10.3333 2H9.66667C7.08934 2 5 4.08934 5 6.66667V8.33333M15 8.33333H5M15 8.33333V15.3333C15 16.8061 13.8061 18 12.3333 18H7.66667C6.19391 18 5 16.8061 5 15.3333V8.33333M10 12.5V12.5083" stroke="#C0C8D0" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
                placeholder="password"
                className="auth-input"
                minLength="6"
              />
            </div>
          </div>

          <div className="auth-options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span>Remember me</span>
            </label>
            <Link to="#" className="forgot-password">Forgot your password?</Link>
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? 'LOGGING IN...' : 'LOGIN'}
          </button>
        </form>

        <p className="auth-footer">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;


