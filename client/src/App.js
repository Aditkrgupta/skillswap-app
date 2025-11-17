import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Header from './components/Header';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import BrowseSkills from './pages/BrowseSkills';
import Profile from './pages/Profile';
import MySwaps from './pages/MySwaps';
import AddSkill from './pages/AddSkill';
import './App.css';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/browse" element={<BrowseSkills />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/my-swaps" element={<MySwaps />} />
              <Route path="/add-skill" element={<AddSkill />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;