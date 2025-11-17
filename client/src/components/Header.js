import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaExchangeAlt } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import './Header.css';

const Header = () => {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="container">
        <nav className="nav">
          <Link to="/" className="logo">
            <FaExchangeAlt className="logo-icon" />
            SkillSwap
          </Link>
          
          <div className="nav-links">
            <Link to="/">Home</Link>
            <Link to="/browse">Browse Skills</Link>
            {user ? (
              <>
                <Link to="/my-swaps">My Swaps</Link>
                <Link to="/profile">Profile</Link>
                <Link to="/add-skill">Add Skill</Link>
                <div className="user-menu">
                  <span>Hello, {user.name}</span>
                  <button onClick={handleLogout} className="btn btn-outline">
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <div className="auth-buttons">
                <Link to="/login" className="btn btn-outline">
                  Login
                </Link>
                <Link to="/register" className="btn">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;