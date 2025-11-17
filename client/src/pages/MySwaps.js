import React from 'react';
import { useApp } from '../context/AppContext';
import './MySwaps.css';

const MySwaps = () => {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="my-swaps">
        <div className="container">
          <div className="not-logged-in">
            <h2>Please log in to view your swaps</h2>
            <p>You need to be logged in to view your skill swaps.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-swaps">
      <div className="container">
        <div className="swaps-header">
          <h1>My Skill Swaps</h1>
          <p>Manage your ongoing and completed skill exchanges</p>
        </div>

        <div className="coming-soon">
          <div className="coming-soon-content">
            <h3>Feature Coming Soon!</h3>
            <p>
              The skill swap management system is currently under development. 
              Soon you'll be able to:
            </p>
            <ul>
              <li>View all your skill swap requests</li>
              <li>Accept or decline swap proposals</li>
              <li>Chat with your swap partners</li>
              <li>Track swap progress and completion</li>
              <li>Rate your swap experiences</li>
            </ul>
            <p>In the meantime, you can browse skills and start building your profile!</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MySwaps;