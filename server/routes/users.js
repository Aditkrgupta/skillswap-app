const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { users } = require('../data/mockData');

const router = express.Router();

// Get all users
router.get('/', (req, res) => {
  const usersWithoutPassword = users.map(user => {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  });
  
  res.json({
    success: true,
    count: usersWithoutPassword.length,
    data: usersWithoutPassword
  });
});

// Get single user
router.get('/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { password, ...userWithoutPassword } = user;
  res.json({
    success: true,
    data: userWithoutPassword
  });
});

// Update user
router.put('/:id', (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, bio, location } = req.body;
  if (name) users[userIndex].name = name;
  if (bio !== undefined) users[userIndex].bio = bio;
  if (location !== undefined) users[userIndex].location = location;
  users[userIndex].avatar = users[userIndex].name.charAt(0).toUpperCase();

  const { password, ...updatedUser } = users[userIndex];
  res.json({
    success: true,
    data: updatedUser
  });
});

// Add offered skill
router.post('/:id/skills/offered', (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, level, description, category } = req.body;
  const newSkill = {
    id: uuidv4(),
    name,
    level,
    description,
    category
  };

  users[userIndex].skillsOffered.push(newSkill);
  res.json({
    success: true,
    data: users[userIndex].skillsOffered
  });
});

// Add wanted skill
router.post('/:id/skills/wanted', (req, res) => {
  const userIndex = users.findIndex(u => u.id === req.params.id);
  if (userIndex === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, level } = req.body;
  const newSkill = {
    id: uuidv4(),
    name,
    level
  };

  users[userIndex].skillsWanted.push(newSkill);
  res.json({
    success: true,
    data: users[userIndex].skillsWanted
  });
});

module.exports = router;