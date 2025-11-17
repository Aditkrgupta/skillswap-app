import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AddSkill.css';

const AddSkill = () => {
  const [skillType, setSkillType] = useState('offered');
  const [formData, setFormData] = useState({
    name: '',
    level: 'Beginner',
    description: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const { user, dispatch } = useApp();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      const newSkill = {
        id: Date.now().toString(),
        ...formData
      };

      if (skillType === 'offered') {
        dispatch({
          type: 'ADD_SKILL',
          payload: newSkill
        });
      }

      setLoading(false);
      navigate('/profile');
    }, 1000);
  };

  if (!user) {
    return (
      <div className="add-skill">
        <div className="container">
          <div className="not-logged-in">
            <h2>Please log in to add skills</h2>
            <p>You need to be logged in to add skills to your profile.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="add-skill">
      <div className="container">
        <div className="add-skill-header">
          <h1>Add New Skill</h1>
          <p>Share what you can teach or what you want to learn</p>
        </div>

        <div className="skill-type-selector">
          <button
            className={`type-btn ${skillType === 'offered' ? 'active' : ''}`}
            onClick={() => setSkillType('offered')}
          >
            Skill I Can Teach
          </button>
          <button
            className={`type-btn ${skillType === 'wanted' ? 'active' : ''}`}
            onClick={() => setSkillType('wanted')}
          >
            Skill I Want to Learn
          </button>
        </div>

        <form onSubmit={handleSubmit} className="skill-form">
          <div className="form-group">
            <label htmlFor="name">Skill Name *</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="e.g., Web Development, Cooking, Spanish"
            />
          </div>

          <div className="form-group">
            <label htmlFor="level">Skill Level *</label>
            <select
              id="level"
              name="level"
              value={formData.level}
              onChange={handleChange}
              required
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
              {skillType === 'offered' && <option value="Expert">Expert</option>}
            </select>
          </div>

          {skillType === 'offered' && (
            <>
              <div className="form-group">
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe what you can teach, your experience, etc."
                  rows="4"
                />
              </div>

              <div className="form-group">
                <label htmlFor="category">Category</label>
                <input
                  type="text"
                  id="category"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g., Technology, Language, Cooking, Art"
                />
              </div>
            </>
          )}

          <div className="form-actions">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? 'Adding Skill...' : 'Add Skill'}
            </button>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/profile')}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddSkill;