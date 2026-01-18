import React, { useState, useEffect } from 'react';
import '../styles/UsersList.css';

const API_URL = 'https://chat-app-ah3u.onrender.com/api/messages';

const UsersList = ({ onUserSelect, selectedUserId }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`${API_URL}/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!response.ok) {
        throw new Error('Failed to load users');
      }

      const data = await response.json();
      setUsers(data.users);
      setError('');
    } catch (err) {
      setError('Failed to load users');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const filteredUsers = users.filter(user =>
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) {
    return <div className="users-list"><div className="loading-spinner"></div></div>;
  }

  return (
    <div className="users-list">
      <div className="users-search">
        <input
          type="text"
          placeholder="Search users..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>

      {error && <div className="users-error">{error}</div>}
      
      <div className="users-container">
        {filteredUsers.length === 0 ? (
          <p className="no-users">{searchTerm ? 'No users found' : 'No users available'}</p>
        ) : (
          filteredUsers.map((user) => (
            <button
              key={user._id}
              className={`user-item ${selectedUserId === user._id ? 'active' : ''}`}
              onClick={() => onUserSelect(user)}
            >
              <div className="user-avatar">
                {user.email.charAt(0).toUpperCase()}
              </div>
              <div className="user-info">
                <p className="user-email">{user.email}</p>
                <p className="user-status">Online</p>
              </div>
              {selectedUserId === user._id && <div className="active-indicator"></div>}
            </button>
          ))
        )}
      </div>
    </div>
  );
};

export default UsersList;
