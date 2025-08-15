import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites, removeFromFavorites } from './store/favActions';
import axios from 'axios';
import { createApiOptions, getImageUrl } from './config/api';
import './SearchResults.css';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);

  useEffect(() => {
    if (query) {
      searchMovies();
    }
  }, [query]);

  const searchMovies = async () => {
    setLoading(true);
    setError(null);
    try {
      const options = createApiOptions('/search/movie', { 
        query: query,
        page: 1,
        include_adult: false
      });
      const response = await axios.request(options);
      setMovies(response.data.results);
    } catch (err) {
      setError('Failed to search movies. Please try again.');
      console.error('Search error:', err);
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

  if (loading) {
    return (
      <div className="search-results-container">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Searching for "{query}"...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="search-results-container">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle"></i>
          <h2>Search Error</h2>
          <p>{error}</p>
          <button onClick={searchMovies} className="retry-btn">
            <i className="fas fa-redo"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="search-results-container">
      <div className="search-header">
        <h1>
          <i className="fas fa-search"></i>
          Search Results for "{query}"
        </h1>
        <p>{movies.length} movies found</p>
      </div>

      {movies.length === 0 ? (
        <div className="no-results">
          <i className="fas fa-search"></i>
          <h2>No movies found</h2>
          <p>Try searching with different keywords</p>
        </div>
      ) : (
        <div className="search-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="search-movie-item">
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
      )}
    </div>
  );
};

export default SearchResults; 