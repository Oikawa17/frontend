// frontend/src/App.js
import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

import Signup from './pages/Signup/Signup';
import Login from './pages/Login/Login';
// import Dashboard from './pages/Dashboard/Dashboard';

function App() {
  return (
    <div className="App">
      <nav className="main-nav">
        <Link to="/">DormHive</Link>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/signup">Sign Up</Link>
        </div>
      </nav>

      <div className="container">
        <Routes>
          <Route path="/signup" element={<Signup />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/dashboard" element={<Dashboard />} /> */}
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </div>
  );
}

// Simple Home component for the root path
const Home = () => (
  <div className="home-page">
    <h1>Welcome to DormHive</h1>
    <p>Your one-stop solution for dorm management.</p>
  </div>
);

export default App;