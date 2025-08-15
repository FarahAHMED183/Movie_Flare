import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from './store/themeActions';
import './NavBar.css';

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const favorites = useSelector(state => state.favorites.favorites);
  const { isDarkMode } = useSelector(state => state.theme);
  const [currentUser, setCurrentUser] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // Check for logged in user on component mount and when location changes
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (path) => {
    return location.pathname === path;
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('rememberMe');
    setCurrentUser(null);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setShowSearch(false);
    }
  };

  const handleThemeToggle = () => {
    dispatch(toggleTheme());
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Escape') {
      setShowSearch(false);
      setSearchQuery('');
    }
  };

  return (
    <nav className={`modern-navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link className="nav-brand" to="/">
          <i className="fas fa-film"></i>
          <span>Movie Flare</span>
        </Link>

        <button
          className={`mobile-menu-btn ${isMobileMenuOpen ? 'active' : ''}`}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <div className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
          <Link
            to="/"
            className={`nav-link ${isActive('/') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-home"></i>
            <span>Home</span>
          </Link>

          <Link
            to="/categories"
            className={`nav-link ${isActive('/categories') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-th-large"></i>
            <span>Categories</span>
          </Link>

          <Link
            to="/trending"
            className={`nav-link ${isActive('/trending') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-fire"></i>
            <span>Trending</span>
          </Link>

          <Link
            to="/watchlist"
            className={`nav-link ${isActive('/watchlist') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-bookmark"></i>
            <span>Watchlist</span>
            {currentUser && JSON.parse(localStorage.getItem('watchlist') || '[]').length > 0 && (
              <span className="watchlist-badge">{JSON.parse(localStorage.getItem('watchlist') || '[]').length}</span>
            )}
          </Link>

          <Link
            to="/favorites"
            className={`nav-link ${isActive('/favorites') ? 'active' : ''}`}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <i className="fas fa-heart"></i>
            <span>Favorites</span>
            {favorites.length > 0 && (
              <span className="favorites-badge">{favorites.length}</span>
            )}
          </Link>

          <div className="nav-actions">
            <button
              className="theme-toggle"
              onClick={handleThemeToggle}
              aria-label="Toggle theme"
              title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              <i className={`fas ${isDarkMode ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            <div className="search-container">
              <button
                className="search-toggle"
                onClick={() => setShowSearch(!showSearch)}
                aria-label="Toggle search"
              >
                <i className="fas fa-search"></i>
              </button>
              
              {showSearch && (
                <form className="search-form" onSubmit={handleSearch}>
                  <input
                    type="text"
                    placeholder="Search movies..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={handleKeyPress}
                    autoFocus
                  />
                  <button type="submit" className="search-submit">
                    <i className="fas fa-search"></i>
                  </button>
                  <button
                    type="button"
                    className="search-close"
                    onClick={() => {
                      setShowSearch(false);
                      setSearchQuery('');
                    }}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </form>
              )}
            </div>
          </div>

          {currentUser ? (
            <div className="user-menu">
              <div className="user-greeting">
                <i className="fas fa-user"></i>
                <span>Hello, {currentUser.username}</span>
              </div>
              
              <div className="user-dropdown">
                <button className="user-dropdown-toggle">
                  <i className="fas fa-chevron-down"></i>
                </button>
                
                <div className="user-dropdown-menu">
                  <Link
                    to="/profile"
                    className="dropdown-item"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <i className="fas fa-user-circle"></i>
                    <span>Profile</span>
                  </Link>
                  
                  <Link
                    to="/settings"
                    className="dropdown-item"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <i className="fas fa-cog"></i>
                    <span>Settings</span>
                  </Link>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button
                    className="dropdown-item logout-btn"
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <i className="fas fa-sign-out-alt"></i>
                    <span>Logout</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="nav-auth">
              <Link
                to="/SignUp"
                className={`auth-btn signup-btn ${isActive('/SignUp') ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-user-plus"></i>
                <span>Sign Up</span>
              </Link>

              <Link
                to="/Login"
                className={`auth-btn login-btn ${isActive('/Login') ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <i className="fas fa-sign-in-alt"></i>
                <span>Login</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
