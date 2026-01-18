import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import UsersList from './UsersList';
import Messaging from './Messaging';
import ThemeToggle from './ThemeToggle';
import '../styles/Dashboard.css';

const API_URL = 'https://chat-app-ah3u.onrender.com/api/auth';

const Dashboard = ({ onLogout }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    // Load saved theme preference
    const savedTheme = localStorage.getItem('theme');
    const darkMode = savedTheme === null ? true : savedTheme === 'dark';
    setIsDarkMode(darkMode);
    applyTheme(darkMode);
    
    fetchUser();
  }, []);

  const applyTheme = (isDark) => {
    if (isDark) {
      document.body.classList.remove('light-mode');
      document.body.classList.add('dark-mode');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-mode');
      document.body.classList.add('light-mode');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleThemeToggle = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    applyTheme(newMode);
  };

  const fetchUser = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }

      const data = await response.json();
      setUser(data.user);
    } catch (error) {
      console.error('Failed to fetch user:', error);
      onLogout();
      navigate('/login');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  if (loading) {
    return <div className="dashboard-container">Loading...</div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>ChatApp</h1>
        <div className="header-actions">
          <ThemeToggle isDarkMode={isDarkMode} onToggle={handleThemeToggle} />
          <button className="logout-btn" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="dashboard-content-wrapper">
        <div className="dashboard-main">
          <div className="sidebar">
            <div className="sidebar-header">
              <div className="current-user-info">
                <div className="user-avatar-large">
                  {user?.email?.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="current-user-email">{user?.email}</p>
                  <p className="current-user-status">Online</p>
                </div>
              </div>
            </div>

            <UsersList 
              onUserSelect={setSelectedUser}
              selectedUserId={selectedUser?._id}
            />
          </div>

          <div className="main-content">
            <Messaging 
              selectedUser={selectedUser}
              currentUserEmail={user?.email}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
