import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { setTheme } from './store/themeActions';
import './Settings.css';

const Settings = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const { theme } = useSelector(state => state.theme);
  const dispatch = useDispatch();
  const [settings, setSettings] = useState({
    language: 'en',
    notifications: {
      email: true,
      push: false,
      recommendations: true
    },
    privacy: {
      profileVisibility: 'public',
      showWatchlist: true,
      showFavorites: true
    },
    display: {
      gridSize: 'medium',
      showRatings: true,
      showYear: true,
      autoPlay: false
    }
  });
  const [isSaving, setIsSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user) {
      navigate('/Login');
      return;
    }
    
    setCurrentUser(user);
    
    // Load saved settings
    const savedSettings = JSON.parse(localStorage.getItem('userSettings') || '{}');
    setSettings(prev => ({ ...prev, ...savedSettings }));
  }, [navigate]);

  const handleSettingChange = (category, key, value) => {
    if (category === 'theme') {
      dispatch(setTheme(value));
    } else {
      setSettings(prev => ({
        ...prev,
        [category]: {
          ...prev[category],
          [key]: value
        }
      }));
    }
  };

  const handleSaveSettings = async () => {
    setIsSaving(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Save to localStorage
    localStorage.setItem('userSettings', JSON.stringify(settings));
    
    setIsSaving(false);
    
    // Show success message
    alert('Settings saved successfully!');
  };

  const resetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      const defaultSettings = {
        language: 'en',
        notifications: {
          email: true,
          push: false,
          recommendations: true
        },
        privacy: {
          profileVisibility: 'public',
          showWatchlist: true,
          showFavorites: true
        },
        display: {
          gridSize: 'medium',
          showRatings: true,
          showYear: true,
          autoPlay: false
        }
      };
      
      setSettings(defaultSettings);
      dispatch(setTheme('auto'));
      localStorage.setItem('userSettings', JSON.stringify({...defaultSettings, theme: 'auto'}));
    }
  };

  const exportData = () => {
    const userData = {
      user: currentUser,
      favorites: JSON.parse(localStorage.getItem('favorites') || '[]'),
      watchlist: JSON.parse(localStorage.getItem('watchlist') || '[]'),
      settings: settings
    };
    
    const dataStr = JSON.stringify(userData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `movieapp-data-${currentUser.username}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
  };

  if (!currentUser) {
    return null;
  }

  return (
    <div className="settings-container">
      <div className="settings-header">
        <h1>
          <i className="fas fa-cog"></i>
          Settings
        </h1>
        <p>Customize your MovieApp experience</p>
      </div>

      <div className="settings-content">
        <div className="settings-section">
          <h3>
            <i className="fas fa-palette"></i>
            Appearance
          </h3>
          <div className="setting-group">
            <label htmlFor="theme">Theme</label>
            <select
              id="theme"
              value={theme}
              onChange={(e) => handleSettingChange('theme', null, e.target.value)}
            >
              <option value="auto">Auto (System)</option>
              <option value="light">Light</option>
              <option value="dark">Dark</option>
            </select>
          </div>
          
          <div className="setting-group">
            <label htmlFor="language">Language</label>
            <select
              id="language"
              value={settings.language}
              onChange={(e) => handleSettingChange('language', null, e.target.value)}
            >
              <option value="en">English</option>
              <option value="es">Español</option>
              <option value="fr">Français</option>
              <option value="de">Deutsch</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h3>
            <i className="fas fa-bell"></i>
            Notifications
          </h3>
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.notifications.email}
                onChange={(e) => handleSettingChange('notifications', 'email', e.target.checked)}
              />
              <span className="checkmark"></span>
              Email notifications
            </label>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.notifications.push}
                onChange={(e) => handleSettingChange('notifications', 'push', e.target.checked)}
              />
              <span className="checkmark"></span>
              Push notifications
            </label>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.notifications.recommendations}
                onChange={(e) => handleSettingChange('notifications', 'recommendations', e.target.checked)}
              />
              <span className="checkmark"></span>
              Movie recommendations
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>
            <i className="fas fa-shield-alt"></i>
            Privacy
          </h3>
          <div className="setting-group">
            <label htmlFor="profileVisibility">Profile Visibility</label>
            <select
              id="profileVisibility"
              value={settings.privacy.profileVisibility}
              onChange={(e) => handleSettingChange('privacy', 'profileVisibility', e.target.value)}
            >
              <option value="public">Public</option>
              <option value="friends">Friends Only</option>
              <option value="private">Private</option>
            </select>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.privacy.showWatchlist}
                onChange={(e) => handleSettingChange('privacy', 'showWatchlist', e.target.checked)}
              />
              <span className="checkmark"></span>
              Show my watchlist to others
            </label>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.privacy.showFavorites}
                onChange={(e) => handleSettingChange('privacy', 'showFavorites', e.target.checked)}
              />
              <span className="checkmark"></span>
              Show my favorites to others
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>
            <i className="fas fa-desktop"></i>
            Display
          </h3>
          <div className="setting-group">
            <label htmlFor="gridSize">Grid Size</label>
            <select
              id="gridSize"
              value={settings.display.gridSize}
              onChange={(e) => handleSettingChange('display', 'gridSize', e.target.value)}
            >
              <option value="small">Small</option>
              <option value="medium">Medium</option>
              <option value="large">Large</option>
            </select>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.display.showRatings}
                onChange={(e) => handleSettingChange('display', 'showRatings', e.target.checked)}
              />
              <span className="checkmark"></span>
              Show movie ratings
            </label>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.display.showYear}
                onChange={(e) => handleSettingChange('display', 'showYear', e.target.checked)}
              />
              <span className="checkmark"></span>
              Show release year
            </label>
          </div>
          
          <div className="setting-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={settings.display.autoPlay}
                onChange={(e) => handleSettingChange('display', 'autoPlay', e.target.checked)}
              />
              <span className="checkmark"></span>
              Auto-play movie trailers
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>
            <i className="fas fa-database"></i>
            Data Management
          </h3>
          <div className="data-actions">
            <button onClick={exportData} className="export-btn">
              <i className="fas fa-download"></i>
              Export My Data
            </button>
            
            <button onClick={resetSettings} className="reset-btn">
              <i className="fas fa-undo"></i>
              Reset to Default
            </button>
          </div>
        </div>

        <div className="settings-actions">
          <button
            onClick={handleSaveSettings}
            disabled={isSaving}
            className="save-settings-btn"
          >
            <i className={`fas ${isSaving ? 'fa-spinner fa-spin' : 'fa-save'}`}></i>
            {isSaving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings; 