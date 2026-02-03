import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Navbar Component
 * Displays app name and user info with logout functionality
 */
const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <h1>✨ Mini Social</h1>
        {user.username && (
          <div className="navbar-user">
            <span className="navbar-username">@{user.username}</span>
            <button onClick={handleLogout} className="btn-logout">
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
