import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaExchangeAlt, FaSearch, FaUsers, FaHandshake } from 'react-icons/fa';
import { usersAPI, getMockUsers } from '../services/api';
import SkillCard from '../components/SkillCard';
import { useApp } from '../context/AppContext';
import './Home.css';

const Home = () => {
  const [featuredSkills, setFeaturedSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useApp();

  useEffect(() => {
    fetchFeaturedSkills();
  }, []);

  const fetchFeaturedSkills = async () => {
    try {
      let response;
      try {
        response = await usersAPI.getUsers();
      } catch (error) {
        // Fallback to mock data if API is not available
        console.log('Using mock data');
        response = await getMockUsers();
      }

      const users = response.data.data;
      const skills = [];
      
      users.forEach(user => {
        user.skillsOffered.forEach(skill => {
          skills.push({
            user: {
              id: user.id,
              name: user.name,
              location: user.location,
              rating: user.rating,
              completedSwaps: user.completedSwaps,
              avatar: user.avatar
            },
            skill
          });
        });
      });

      setFeaturedSkills(skills.slice(0, 6));
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="home">
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Exchange Skills, Grow Together</h1>
            <p>
              SkillSwap connects people who want to learn new skills with those who can teach them. 
              No money exchanged, just knowledge shared.
            </p>
            <div className="hero-buttons">
              {user ? (
                <Link to="/browse" className="btn btn-large">
                  Browse Skills
                </Link>
              ) : (
                <>
                  <Link to="/register" className="btn btn-large">
                    Get Started
                  </Link>
                  <Link to="/browse" className="btn btn-large btn-outline">
                    Browse Skills
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="how-it-works">
        <div className="container">
          <h2 className="section-title">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-icon">
                <FaUsers />
              </div>
              <h3>Create Profile</h3>
              <p>Sign up and create your profile. List the skills you have to offer and what you'd like to learn.</p>
            </div>
            <div className="step">
              <div className="step-icon">
                <FaSearch />
              </div>
              <h3>Find Matches</h3>
              <p>Browse our database to find people with the skills you want who are interested in what you offer.</p>
            </div>
            <div className="step">
              <div className="step-icon">
                <FaHandshake />
              </div>
              <h3>Connect & Swap</h3>
              <p>Connect with your match and arrange your skill swap sessions. Learn and teach at your own pace.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="featured-skills">
        <div className="container">
          <h2 className="section-title">Featured Skills</h2>
          {loading ? (
            <div className="loading">Loading skills...</div>
          ) : (
            <div className="skills-grid">
              {featuredSkills.map((item, index) => (
                <SkillCard 
                  key={`${item.user.id}-${index}`}
                  user={item.user}
                  skill={item.skill}
                />
              ))}
            </div>
          )}
          <div className="view-all">
            <Link to="/browse" className="btn">
              View All Skills
            </Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Start Swapping Skills?</h2>
            <p>Join our community of learners and teachers today.</p>
            {!user && (
              <Link to="/register" className="btn btn-large">
                Join Now
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;