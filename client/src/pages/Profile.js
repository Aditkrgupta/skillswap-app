import React from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './Profile.css';

const Profile = () => {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="profile">
        <div className="container">
          <div className="not-logged-in">
            <h2>Please log in to view your profile</h2>
            <p>You need to be logged in to view and edit your profile.</p>
            <Link to="/login" className="btn">Log In</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile">
      <div className="container">
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-circle">
              {user.avatar}
            </div>
          </div>
          <div className="profile-info">
            <h1>{user.name}</h1>
            <p className="profile-location">{user.location}</p>
            <p className="profile-bio">{user.bio}</p>
            <div className="profile-stats">
              <div className="stat">
                <span className="stat-value">{user.rating}</span>
                <span className="stat-label">Rating</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user.completedSwaps}</span>
                <span className="stat-label">Completed Swaps</span>
              </div>
              <div className="stat">
                <span className="stat-value">{user.skillsOffered.length}</span>
                <span className="stat-label">Skills Offered</span>
              </div>
            </div>
          </div>
        </div>

        <div className="profile-content">
          <div className="skills-section">
            <div className="section-header">
              <h2>Skills I Can Teach</h2>
              <Link to="/add-skill" className="btn">
                Add Skill
              </Link>
            </div>
            
            {user.skillsOffered.length === 0 ? (
              <div className="no-skills">
                <p>You haven't added any skills yet.</p>
                <Link to="/add-skill" className="btn">
                  Add Your First Skill
                </Link>
              </div>
            ) : (
              <div className="skills-grid">
                {user.skillsOffered.map((skill) => (
                  <div key={skill.id} className="skill-item">
                    <h4>{skill.name}</h4>
                    <span className={`level-badge level-${skill.level.toLowerCase()}`}>
                      {skill.level}
                    </span>
                    {skill.description && <p>{skill.description}</p>}
                    {skill.category && (
                      <span className="category-tag">{skill.category}</span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="skills-section">
            <div className="section-header">
              <h2>Skills I Want to Learn</h2>
              <button className="btn btn-outline" disabled>
                Coming Soon
              </button>
            </div>
            <div className="no-skills">
              <p>Feature coming soon - you'll be able to add skills you want to learn!</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;