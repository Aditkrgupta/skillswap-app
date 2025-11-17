const express = require('express');
const { v4: uuidv4 } = require('uuid');
const { users, skillSwaps } = require('../data/mockData');

const router = express.Router();

// Get all skill swaps
router.get('/swaps', (req, res) => {
  const swapsWithUsers = skillSwaps.map(swap => {
    const requester = users.find(u => u.id === swap.requesterId);
    const provider = users.find(u => u.id === swap.providerId);
    
    return {
      ...swap,
      requester: {
        id: requester.id,
        name: requester.name,
        email: requester.email,
        avatar: requester.avatar
      },
      provider: {
        id: provider.id,
        name: provider.name,
        email: provider.email,
        avatar: provider.avatar
      }
    };
  });

  res.json({
    success: true,
    count: swapsWithUsers.length,
    data: swapsWithUsers
  });
});

// Create new skill swap
router.post('/swaps', (req, res) => {
  const { requesterId, providerId, skillOffered, skillRequested, proposedDate, location } = req.body;

  const newSwap = {
    id: uuidv4(),
    requesterId,
    providerId,
    skillOffered,
    skillRequested,
    status: 'pending',
    proposedDate: proposedDate ? new Date(proposedDate) : null,
    location: location || 'Virtual',
    messages: [],
    createdAt: new Date()
  };

  skillSwaps.push(newSwap);

  // Populate user data for response
  const requester = users.find(u => u.id === requesterId);
  const provider = users.find(u => u.id === providerId);

  const swapWithUsers = {
    ...newSwap,
    requester: {
      id: requester.id,
      name: requester.name,
      email: requester.email,
      avatar: requester.avatar
    },
    provider: {
      id: provider.id,
      name: provider.name,
      email: provider.email,
      avatar: provider.avatar
    }
  };

  res.status(201).json({
    success: true,
    data: swapWithUsers
  });
});

// Update swap status
router.put('/swaps/:id', (req, res) => {
  const swapIndex = skillSwaps.findIndex(s => s.id === req.params.id);
  if (swapIndex === -1) {
    return res.status(404).json({ message: 'Swap not found' });
  }

  const { status } = req.body;
  if (status) {
    skillSwaps[swapIndex].status = status;
  }

  // If completed, increment user swap counts
  if (status === 'completed') {
    const swap = skillSwaps[swapIndex];
    const requester = users.find(u => u.id === swap.requesterId);
    const provider = users.find(u => u.id === swap.providerId);
    
    if (requester) requester.completedSwaps += 1;
    if (provider) provider.completedSwaps += 1;
  }

  const updatedSwap = skillSwaps[swapIndex];
  const requester = users.find(u => u.id === updatedSwap.requesterId);
  const provider = users.find(u => u.id === updatedSwap.providerId);

  const swapWithUsers = {
    ...updatedSwap,
    requester: {
      id: requester.id,
      name: requester.name,
      email: requester.email,
      avatar: requester.avatar
    },
    provider: {
      id: provider.id,
      name: provider.name,
      email: provider.email,
      avatar: provider.avatar
    }
  };

  res.json({
    success: true,
    data: swapWithUsers
  });
});

// Add message to swap
router.post('/swaps/:id/messages', (req, res) => {
  const swapIndex = skillSwaps.findIndex(s => s.id === req.params.id);
  if (swapIndex === -1) {
    return res.status(404).json({ message: 'Swap not found' });
  }

  const { userId, text } = req.body;
  const newMessage = {
    id: uuidv4(),
    userId,
    text,
    timestamp: new Date()
  };

  skillSwaps[swapIndex].messages.push(newMessage);

  // Populate user data for the message
  const user = users.find(u => u.id === userId);
  const messageWithUser = {
    ...newMessage,
    user: {
      id: user.id,
      name: user.name,
      avatar: user.avatar
    }
  };

  res.json({
    success: true,
    data: messageWithUser
  });
});

// Get user's swaps
router.get('/swaps/user/:userId', (req, res) => {
  const userSwaps = skillSwaps.filter(
    swap => swap.requesterId === req.params.userId || swap.providerId === req.params.userId
  );

  const swapsWithUsers = userSwaps.map(swap => {
    const requester = users.find(u => u.id === swap.requesterId);
    const provider = users.find(u => u.id === swap.providerId);
    
    return {
      ...swap,
      requester: {
        id: requester.id,
        name: requester.name,
        email: requester.email,
        avatar: requester.avatar
      },
      provider: {
        id: provider.id,
        name: provider.name,
        email: provider.email,
        avatar: provider.avatar
      }
    };
  });

  res.json({
    success: true,
    count: swapsWithUsers.length,
    data: swapsWithUsers
  });
});

module.exports = router;