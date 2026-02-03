import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Feed from './pages/Feed';
import './styles.css';

/**
 * Main App Component
 * Handles routing and authentication state properly
 */
function App() {
  const [isAuth, setIsAuth] = useState(false);

  // Check token on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    setIsAuth(!!token);
  }, []);

  return (
    <Router>
      <Routes>

        {/* Public Routes */}
        <Route
          path="/login"
          element={isAuth ? <Navigate to="/" /> : <Login setIsAuth={setIsAuth} />}
        />

        <Route
          path="/signup"
          element={isAuth ? <Navigate to="/" /> : <Signup />}
        />

        {/* Protected Route */}
        <Route
          path="/"
          element={isAuth ? <Feed /> : <Navigate to="/login" />}
        />

        {/* Catch All */}
        <Route
          path="*"
          element={<Navigate to={isAuth ? "/" : "/login"} />}
        />

      </Routes>
    </Router>
  );
}

export default App;
