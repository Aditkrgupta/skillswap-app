import React from 'react';
import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaStar } from 'react-icons/fa';
import { useApp } from '../context/AppContext';
import './SkillCard.css';

const SkillCard = ({ user, skill, showRequestButton = true }) => {
  const { user: currentUser } = useApp();

  const canRequestSwap = currentUser && currentUser.id !== user.id;

  return (
    <div className="skill-card">
      <div className="skill-header">
        <div className="skill-icon">
          <FaStar />
        </div>
        <h3>{skill.name}</h3>
      </div>
      
      <div className="skill-body">
        <div className="skill-user">
          <div className="user-avatar">
            {user.avatar}
          </div>
          <div>
            <h4>{user.name}</h4>
            <p className="location">
              <FaMapMarkerAlt /> {user.location}
            </p>
          </div>
        </div>
        
        <p className="skill-description">{skill.description}</p>
        
        <div className="skill-level">
          <span className={`level-badge level-${skill.level.toLowerCase()}`}>
            {skill.level}
          </span>
        </div>
        
        <div className="user-stats">
          <div className="stat">
            <span className="stat-value">{user.rating}</span>
            <span className="stat-label">Rating</span>
          </div>
          <div className="stat">
            <span className="stat-value">{user.completedSwaps}</span>
            <span className="stat-label">Swaps</span>
          </div>
        </div>
        
        {showRequestButton && canRequestSwap && (
          <div className="skill-actions">
            <Link 
              to={`/request-swap/${user.id}?skill=${skill.name}`} 
              className="btn"
            >
              Request Swap
            </Link>
          </div>
        )}
        
        {showRequestButton && !currentUser && (
          <div className="skill-actions">
            <Link to="/login" className="btn">
              Login to Request Swap
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default SkillCard;