import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MovieList from './MovieList';
import MovieDetail from './MovieDetail';
import NavBar from './NavBar';
import SignupForm from './SignUp';
import Login from './Login';
import Favorites from './Favorites';
import SearchResults from './SearchResults';
import Categories from './Categories';
import Trending from './Trending';
import Watchlist from './Watchlist';
import Profile from './Profile';
import Settings from './Settings';
import './App.css';
import './NavBar.css';

function App() {
  const { isDarkMode } = useSelector(state => state.theme);

  useEffect(() => {
    // Apply theme class to document body
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      document.body.classList.remove('light-theme');
    } else {
      document.body.classList.add('light-theme');
      document.body.classList.remove('dark-theme');
    }
  }, [isDarkMode]);

  useEffect(() => {
    // Listen for system theme changes when theme is set to 'auto'
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
      // This will be handled by the theme reducer when theme is 'auto'
      window.location.reload(); // Simple way to re-evaluate auto theme
    };

    mediaQuery.addListener?.(handleChange) || mediaQuery.addEventListener?.('change', handleChange);
    
    return () => {
      mediaQuery.removeListener?.(handleChange) || mediaQuery.removeEventListener?.('change', handleChange);
    };
  }, []);

  return (
    <div className={`app ${isDarkMode ? 'dark-theme' : 'light-theme'}`}>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/" element={<MovieList />} />
          <Route path="/movie/:id" element={<MovieDetail />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/trending" element={<Trending />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/SignUp" element={<SignupForm />} />
          <Route path="/Login" element={<Login />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
