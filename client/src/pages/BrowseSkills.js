import React, { useState, useEffect } from 'react';
import { usersAPI, getMockUsers } from '../services/api';
import SkillCard from '../components/SkillCard';
import './BrowseSkills.css';

const BrowseSkills = () => {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchSkills();
  }, []);

  const fetchSkills = async () => {
    try {
      let response;
      try {
        response = await usersAPI.getUsers();
      } catch (error) {
        response = await getMockUsers();
      }

      const users = response.data.data;
      const allSkills = [];
      
      users.forEach(user => {
        user.skillsOffered.forEach(skill => {
          allSkills.push({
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

      setSkills(allSkills);
    } catch (error) {
      console.error('Error fetching skills:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredSkills = skills.filter(item =>
    item.skill.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.skill.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="browse-skills">
      <div className="container">
        <div className="browse-header">
          <h1>Browse Available Skills</h1>
          <p>Find people who can teach you new skills</p>
          
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search for skills, descriptions, or users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {loading ? (
          <div className="loading">Loading skills...</div>
        ) : (
          <>
            <div className="skills-count">
              Found {filteredSkills.length} skills
            </div>
            
            <div className="skills-grid">
              {filteredSkills.map((item, index) => (
                <SkillCard
                  key={`${item.user.id}-${index}`}
                  user={item.user}
                  skill={item.skill}
                />
              ))}
            </div>

            {filteredSkills.length === 0 && (
              <div className="no-results">
                <h3>No skills found matching your search</h3>
                <p>Try adjusting your search terms or browse all skills</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BrowseSkills;