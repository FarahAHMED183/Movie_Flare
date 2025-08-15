import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites, removeFromFavorites } from './store/favActions';
import axios from 'axios';
import { createApiOptions, getImageUrl } from './config/api';
import './Trending.css';

const Trending = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [timeWindow, setTimeWindow] = useState('day'); // 'day' or 'week'
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);

  useEffect(() => {
    fetchTrendingMovies();
  }, [timeWindow]);

  const fetchTrendingMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const options = createApiOptions(`/trending/movie/${timeWindow}`);
      const response = await axios.request(options);
      setTrendingMovies(response.data.results);
    } catch (err) {
      setError('Failed to load trending movies. Please try again.');
      console.error('Trending movies error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFavoriteClick = (e, movie) => {
    e.preventDefault();
    e.stopPropagation();
    
    const isFavorite = favorites.some(fav => fav.id === movie.id);
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id));
    } else {
      dispatch(addToFavorites(movie));
    }
  };

  const isFavorite = (movieId) => {
    return favorites.some(fav => fav.id === movieId);
  };

  const getTrendingIcon = (index) => {
    if (index === 0) return 'fas fa-crown';
    if (index === 1) return 'fas fa-medal';
    if (index === 2) return 'fas fa-award';
    return 'fas fa-fire';
  };

  const getTrendingColor = (index) => {
    if (index === 0) return '#FFD700'; // Gold
    if (index === 1) return '#C0C0C0'; // Silver
    if (index === 2) return '#CD7F32'; // Bronze
    return '#4682B4'; // Default blue
  };

  if (loading) {
    return (
      <div className="trending-container">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading trending movies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="trending-container">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle"></i>
          <h2>Error Loading Trending Movies</h2>
          <p>{error}</p>
          <button onClick={fetchTrendingMovies} className="retry-btn">
            <i className="fas fa-redo"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="trending-container">
      <div className="trending-header">
        <h1>
          <i className="fas fa-fire"></i>
          Trending Movies
        </h1>
        <p>What's hot right now</p>
        
        <div className="time-window-selector">
          <button
            className={`time-btn ${timeWindow === 'day' ? 'active' : ''}`}
            onClick={() => setTimeWindow('day')}
          >
            <i className="fas fa-calendar-day"></i>
            Today
          </button>
          <button
            className={`time-btn ${timeWindow === 'week' ? 'active' : ''}`}
            onClick={() => setTimeWindow('week')}
          >
            <i className="fas fa-calendar-week"></i>
            This Week
          </button>
        </div>
      </div>

      <div className="trending-grid">
        {trendingMovies.map((movie, index) => (
          <div key={movie.id} className="trending-movie-item">
            <div className="trending-rank">
              <i 
                className={getTrendingIcon(index)} 
                style={{ color: getTrendingColor(index) }}
              ></i>
              <span className="rank-number">#{index + 1}</span>
            </div>
            
            <Link to={`/movie/${movie.id}`} className="movie-link">
              <div className="movie-image-container">
                <img
                  src={getImageUrl(movie.poster_path)}
                  alt={movie.title}
                  className="movie-poster"
                  onError={(e) => {
                    e.target.src = '/placeholder-poster.jpg';
                  }}
                />
                <div className="movie-overlay">
                  <div className="movie-info">
                    <h3>{movie.title}</h3>
                    <div className="movie-meta">
                      <span className="rating">
                        <i className="fas fa-star"></i>
                        {movie.vote_average?.toFixed(1) || 'N/A'}
                      </span>
                      <span className="year">
                        {movie.release_date?.split('-')[0] || 'N/A'}
                      </span>
                    </div>
                    <div className="trending-stats">
                      <span className="vote-count">
                        <i className="fas fa-users"></i>
                        {movie.vote_count?.toLocaleString() || '0'} votes
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
            
            <button
              className={`favorite-btn ${isFavorite(movie.id) ? 'active' : ''}`}
              onClick={(e) => handleFavoriteClick(e, movie)}
              aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
            >
              <i className={`fas fa-heart ${isFavorite(movie.id) ? 'fas' : 'far'}`}></i>
            </button>
          </div>
        ))}
      </div>

      <div className="trending-footer">
        <p>
          <i className="fas fa-info-circle"></i>
          Trending movies are updated every {timeWindow === 'day' ? 'day' : 'week'} based on popularity and engagement.
        </p>
      </div>
    </div>
  );
};

export default Trending; 