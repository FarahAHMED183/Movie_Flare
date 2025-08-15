import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites, removeFromFavorites } from './store/favActions';
import axios from 'axios';
import { createApiOptions, getImageUrl } from './config/api';
import './Categories.css';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      fetchMoviesByCategory(selectedCategory.id);
    }
  }, [selectedCategory]);

  const fetchCategories = async () => {
    try {
      const options = createApiOptions('/genre/movie/list');
      const response = await axios.request(options);
      setCategories(response.data.genres);
      if (response.data.genres.length > 0) {
        setSelectedCategory(response.data.genres[0]);
      }
    } catch (err) {
      setError('Failed to load categories. Please try again.');
      console.error('Categories error:', err);
    }
  };

  const fetchMoviesByCategory = async (genreId) => {
    setLoading(true);
    setError(null);
    try {
      const options = createApiOptions('/discover/movie', {
        with_genres: genreId,
        sort_by: 'popularity.desc',
        page: 1
      });
      const response = await axios.request(options);
      setMovies(response.data.results);
    } catch (err) {
      setError('Failed to load movies for this category. Please try again.');
      console.error('Movies by category error:', err);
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

  const getCategoryIcon = (categoryName) => {
    const icons = {
      'Action': 'fas fa-fire',
      'Adventure': 'fas fa-compass',
      'Animation': 'fas fa-magic',
      'Comedy': 'fas fa-laugh',
      'Crime': 'fas fa-shield-alt',
      'Documentary': 'fas fa-camera',
      'Drama': 'fas fa-theater-masks',
      'Family': 'fas fa-home',
      'Fantasy': 'fas fa-dragon',
      'History': 'fas fa-landmark',
      'Horror': 'fas fa-ghost',
      'Music': 'fas fa-music',
      'Mystery': 'fas fa-search',
      'Romance': 'fas fa-heart',
      'Science Fiction': 'fas fa-rocket',
      'TV Movie': 'fas fa-tv',
      'Thriller': 'fas fa-exclamation-triangle',
      'War': 'fas fa-fighter-jet',
      'Western': 'fas fa-hat-cowboy'
    };
    return icons[categoryName] || 'fas fa-film';
  };

  if (error && !selectedCategory) {
    return (
      <div className="categories-container">
        <div className="error-container">
          <i className="fas fa-exclamation-triangle"></i>
          <h2>Error Loading Categories</h2>
          <p>{error}</p>
          <button onClick={fetchCategories} className="retry-btn">
            <i className="fas fa-redo"></i>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="categories-container">
      <div className="categories-header">
        <h1>
          <i className="fas fa-th-large"></i>
          Movie Categories
        </h1>
        <p>Explore movies by genre</p>
      </div>

      <div className="categories-content">
        <div className="categories-sidebar">
          <h3>Genres</h3>
          <div className="category-list">
            {categories.map((category) => (
              <button
                key={category.id}
                className={`category-item ${selectedCategory?.id === category.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                <i className={getCategoryIcon(category.name)}></i>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="movies-section">
          {selectedCategory && (
            <div className="category-header">
              <h2>
                <i className={getCategoryIcon(selectedCategory.name)}></i>
                {selectedCategory.name} Movies
              </h2>
              <p>Discover the best {selectedCategory.name.toLowerCase()} movies</p>
            </div>
          )}

          {loading ? (
            <div className="loading-container">
              <i className="fas fa-spinner fa-spin"></i>
              <p>Loading {selectedCategory?.name} movies...</p>
            </div>
          ) : error ? (
            <div className="error-container">
              <i className="fas fa-exclamation-triangle"></i>
              <h2>Error Loading Movies</h2>
              <p>{error}</p>
              <button onClick={() => fetchMoviesByCategory(selectedCategory.id)} className="retry-btn">
                <i className="fas fa-redo"></i>
                Try Again
              </button>
            </div>
          ) : (
            <div className="movies-grid">
              {movies.map((movie) => (
                <div key={movie.id} className="movie-item">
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
      </div>
    </div>
  );
};

export default Categories; 