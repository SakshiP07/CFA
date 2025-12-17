import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginSignup.css';

const LoginSignup = ({ onLogin }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [authFormData, setAuthFormData] = useState({
    email: '',
    password: '',
    fullName: '',
    username: '',
    company: ''
  });
  const [errorMessage, setErrorMessage] = useState('');

  const navigate = useNavigate();

  const handleAuthInputChange = (e) => {
    const { name, value } = e.target;
    setAuthFormData(prev => ({
      ...prev,
      [name]: value
    }));
    setErrorMessage(''); // Clear error on typing
  };

  const handleAuthSubmit = async (e) => {
    e.preventDefault();

    const API_URL = 'http://localhost:5002/api/auth';
    const endpoint = isSignup ? `${API_URL}/register` : `${API_URL}/login`;

    const payload = isSignup ? {
      name: authFormData.fullName,
      username: authFormData.username,
      email: authFormData.email,
      password: authFormData.password,
      company: authFormData.company
    } : {
      email: authFormData.email,
      password: authFormData.password
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (data.token) {
        // Success: Token received
        localStorage.setItem('user_profile', JSON.stringify({
          name: data.name,
          email: data.email,
          username: isSignup ? authFormData.username : data.email.split('@')[0],
          _id: data._id
        }));
        localStorage.setItem('token', data.token);

        if (onLogin) {
          onLogin(data.role || 'attendee');
        }
        navigate('/');
      } else {
        // Failure: No token (handled as 200 OK with error body or 4xx)
        if (data.message === 'User not found' || response.status === 404) {
          setErrorMessage('User not found. Please register first.');
        } else {
          setErrorMessage(data.message || 'Authentication failed');
        }
      }
    } catch (error) {
      console.error('Auth Error:', error);
      setErrorMessage('An error occurred. Please check network.');
    }
  };

  const toggleAuthMode = () => {
    setIsSignup(!isSignup);
    setAuthFormData({ email: '', password: '', fullName: '', username: '', company: '' });
    setErrorMessage('');
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-form-section">
            <div className="auth-header">
              <h1>{isSignup ? 'Sign Up' : 'Log In'}</h1>
              <p>{isSignup ? 'Create your account to get started' : 'Welcome back! Please enter your details'}</p>
            </div>
            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {isSignup && (
                <>
                  <div className="auth-form-group">
                    <label htmlFor="fullName">Full Name</label>
                    <input
                      type="text"
                      id="fullName"
                      name="fullName"
                      value={authFormData.fullName}
                      onChange={handleAuthInputChange}
                      required
                      placeholder="Enter your full name"
                    />
                  </div>
                  <div className="auth-form-group">
                    <label htmlFor="username">Username</label>
                    <input
                      type="text"
                      id="username"
                      name="username"
                      value={authFormData.username}
                      onChange={handleAuthInputChange}
                      required
                      placeholder="Choose a username"
                    />
                  </div>

                  <div className="auth-form-group">
                    <label htmlFor="company">Company / Institute</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={authFormData.company}
                      onChange={handleAuthInputChange}
                      placeholder="Enter company or institute name"
                    />
                  </div>
                </>
              )}
              <div className="auth-form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={authFormData.email}
                  onChange={handleAuthInputChange}
                  required
                  placeholder="Enter your email"
                />
              </div>
              <div className="auth-form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={authFormData.password}
                  onChange={handleAuthInputChange}
                  required
                  placeholder="Enter your password"
                  minLength={6}
                />
                {errorMessage && <p className="auth-error-message">{errorMessage}</p>}
              </div>
              <button type="submit" className="auth-submit-button">
                {isSignup ? 'Sign Up' : 'Log in'}
              </button>
            </form>
            <div className="auth-footer">
              <p>
                {isSignup ? 'Already have an account? ' : "Don't have an account? "}
                <button type="button" className="auth-toggle-link" onClick={toggleAuthMode}>
                  {isSignup ? 'Login' : 'Sign up'}
                </button>
              </p>
            </div>
          </div>
          <div className="auth-visual-section">
            <div className="auth-visual-content">
              <img
                src="/assets/login/signup_image.png"
                alt="Login Visual"
                className="auth-visual-image"
              />
            </div>
          </div>
        </div>
      </div>
    </div >
  );
};

export default LoginSignup;

