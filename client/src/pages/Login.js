import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authAPI } from '../services/api';
import { useApp } from '../context/AppContext';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useApp();
  const navigate = useNavigate();

  const { email, password } = formData;

  const onChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

 const onSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);
  setError('');

  try {
    // Demo login - works with any email/password
    const demoUser = {
      id: 'demo-user',
      name: email.split('@')[0], // Use part of email as name
      email: email,
      bio: 'SkillSwap demo user',
      location: 'Demo City',
      skillsOffered: [
        {
          id: '1',
          name: 'Web Development',
          level: 'Intermediate',
          description: 'I can teach basic web development skills',
          category: 'Technology'
        }
      ],
      skillsWanted: [
        {
          id: '1',
          name: 'Graphic Design',
          level: 'Beginner'
        }
      ],
      avatar: email.charAt(0).toUpperCase(),
      rating: 4.5,
      completedSwaps: 3
    };

    // Save to localStorage and context
    localStorage.setItem('skillswap_user', JSON.stringify(demoUser));
    login(demoUser);
    
    // Show success message
    alert('Login successful! Welcome back!');
    navigate('/');
    
  } catch (error) {
    setError('Login failed. Please try again.');
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="auth-container">
      <div className="auth-form">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your SkillSwap account</p>
          <div className="demo-credentials">
            <p><strong>Demo:</strong> demo@example.com / password</p>
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={email}
              onChange={onChange}
              required
              placeholder="Enter your email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={onChange}
              required
              placeholder="Enter your password"
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {loading ? 'Signing In...' : 'Sign In'}
          </button>
        </form>

        <div className="auth-footer">
          <p>
            Don't have an account? <Link to="/register">Sign up here</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;