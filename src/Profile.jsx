import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Profile.css';

const Profile = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [userStats, setUserStats] = useState({
    favorites: 0,
    watchlist: 0,
    watched: 0,
    memberSince: null
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    username: '',
    email: ''
  });
  const navigate = useNavigate();
  const favorites = useSelector(state => state.favorites.favorites);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/Login');
      return;
    }
    
    setCurrentUser(user);
    setEditForm({
      name: user.name || '',
      username: user.username || '',
      email: user.email || ''
    });
    
    loadUserStats();
  }, [navigate, favorites]);

  const loadUserStats = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    const watchedCount = watchlist.filter(movie => movie.watched).length;
    
    setUserStats({
      favorites: favorites.length,
      watchlist: watchlist.length,
      watched: watchedCount,
      memberSince: currentUser?.createdAt || new Date().toISOString()
    });
  };

  const handleEditSubmit = (e) => {
    e.preventDefault();
    
    // Update user data
    const updatedUser = {
      ...currentUser,
      name: editForm.name,
      username: editForm.username,
      email: editForm.email
    };
    
    // Update localStorage
    localStorage.setItem('currentUser', JSON.stringify(updatedUser));
    
    // Update users array
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const updatedUsers = users.map(user => 
      user.id === currentUser.id ? updatedUser : user
    );
    localStorage.setItem('users', JSON.stringify(updatedUsers));
    
    setCurrentUser(updatedUser);
    setIsEditing(false);
  };

  const handleDeleteAccount = () => {
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      // Remove user from users array
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const updatedUsers = users.filter(user => user.id !== currentUser.id);
      localStorage.setItem('users', JSON.stringify(updatedUsers));
      
      // Clear user data
      localStorage.removeItem('currentUser');
      localStorage.removeItem('rememberMe');
      localStorage.removeItem('watchlist');
      
      // Redirect to home
      navigate('/');
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="profile-container">
      <div className="profile-header">
        <h1>
          <i className="fas fa-user-circle"></i>
          Profile
        </h1>
        <p>Manage your account and preferences</p>
      </div>

      <div className="profile-content">
        <div className="profile-section">
          <div className="profile-avatar">
            <i className="fas fa-user"></i>
            <div className="avatar-overlay">
              <i className="fas fa-camera"></i>
            </div>
          </div>

          <div className="profile-info">
            <h2>{currentUser.name}</h2>
            <p className="username">@{currentUser.username}</p>
            <p className="email">{currentUser.email}</p>
            <p className="member-since">
              <i className="fas fa-calendar"></i>
              Member since {formatDate(userStats.memberSince)}
            </p>
          </div>

          <div className="profile-actions">
            <button
              className="edit-btn"
              onClick={() => setIsEditing(!isEditing)}
            >
              <i className="fas fa-edit"></i>
              {isEditing ? 'Cancel' : 'Edit Profile'}
            </button>
          </div>
        </div>

        {isEditing && (
          <div className="edit-profile-section">
            <h3>Edit Profile</h3>
            <form onSubmit={handleEditSubmit} className="edit-form">
              <div className="form-group">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  value={editForm.name}
                  onChange={(e) => setEditForm({...editForm, name: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="username">Username</label>
                <input
                  type="text"
                  id="username"
                  value={editForm.username}
                  onChange={(e) => setEditForm({...editForm, username: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="email"
                  id="email"
                  value={editForm.email}
                  onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                  required
                />
              </div>
              
              <div className="form-actions">
                <button type="submit" className="save-btn">
                  <i className="fas fa-save"></i>
                  Save Changes
                </button>
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setIsEditing(false)}
                >
                  <i className="fas fa-times"></i>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        <div className="stats-section">
          <h3>Your Statistics</h3>
          <div className="stats-grid">
            <div className="stat-card">
              <i className="fas fa-heart"></i>
              <div className="stat-content">
                <h4>{userStats.favorites}</h4>
                <p>Favorites</p>
              </div>
            </div>
            
            <div className="stat-card">
              <i className="fas fa-bookmark"></i>
              <div className="stat-content">
                <h4>{userStats.watchlist}</h4>
                <p>Watchlist</p>
              </div>
            </div>
            
            <div className="stat-card">
              <i className="fas fa-eye"></i>
              <div className="stat-content">
                <h4>{userStats.watched}</h4>
                <p>Watched</p>
              </div>
            </div>
            
            <div className="stat-card">
              <i className="fas fa-calendar-alt"></i>
              <div className="stat-content">
                <h4>{Math.ceil((new Date() - new Date(userStats.memberSince)) / (1000 * 60 * 60 * 24))}</h4>
                <p>Days Active</p>
              </div>
            </div>
          </div>
        </div>

        <div className="account-section">
          <h3>Account Settings</h3>
          <div className="account-actions">
            <button className="change-password-btn">
              <i className="fas fa-key"></i>
              Change Password
            </button>
            
            <button className="export-data-btn">
              <i className="fas fa-download"></i>
              Export Data
            </button>
            
            <button className="delete-account-btn" onClick={handleDeleteAccount}>
              <i className="fas fa-trash"></i>
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile; 