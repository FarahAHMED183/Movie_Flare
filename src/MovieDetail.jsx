import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites, removeFromFavorites } from './store/favActions';
import axios from 'axios';
import { createApiOptions, getImageUrl } from './config/api';
import './MovieDetails.css';

const MovieDetail = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);
  const [currentUser, setCurrentUser] = useState(null);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);
    fetchMovieDetails();
  }, [id]);

  useEffect(() => {
    if (currentUser && movie) {
      checkWatchlistStatus();
    }
  }, [currentUser, movie]);

  const fetchMovieDetails = async () => {
    setLoading(true);
    setError(null);
    try {
      const options = createApiOptions(`/movie/${id}`, { append_to_response: 'videos,credits,similar' });
      const response = await axios.request(options);
      setMovie(response.data);
    } catch (err) {
      setError('Failed to load movie details. Please try again.');
      console.error('Movie details error:', err);
    } finally {
      setLoading(false);
    }
  };

  const checkWatchlistStatus = () => {
    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setIsInWatchlist(watchlist.some(item => item.id === movie.id));
  };

  const handleFavoriteClick = () => {
    const isFavorite = favorites.some(fav => fav.id === movie.id);
    if (isFavorite) {
      dispatch(removeFromFavorites(movie.id));
    } else {
      dispatch(addToFavorites(movie));
    }
  };

  const handleWatchlistClick = () => {
    if (!currentUser) {
      alert('Please login to add movies to your watchlist');
      return;
    }

    const watchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    
    if (isInWatchlist) {
      const updatedWatchlist = watchlist.filter(item => item.id !== movie.id);
      localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
      setIsInWatchlist(false);
    } else {
      const movieToAdd = {
        ...movie,
        addedAt: Date.now(),
        watched: false
      };
      watchlist.push(movieToAdd);
      localStorage.setItem('watchlist', JSON.stringify(watchlist));
      setIsInWatchlist(true);
    }
  };

  const isFavorite = (movieId) => {
    return favorites.some(fav => fav.id === movieId);
  };

  const formatRuntime = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="movie-detail-page">
        <div className="movie-detail-loading">
          <div className="loading-spinner">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading movie details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="movie-detail-page">
        <div className="movie-detail-error">
          <div className="error-content">
            <i className="fas fa-exclamation-triangle"></i>
            <h2>Error Loading Movie</h2>
            <p>{error}</p>
            <Link to="/" className="back-btn">
              <i className="fas fa-arrow-left"></i>
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="movie-detail-page">
        <div className="movie-detail-error">
          <div className="error-content">
            <i className="fas fa-film"></i>
            <h2>Movie Not Found</h2>
            <p>The movie you're looking for doesn't exist.</p>
            <Link to="/" className="back-btn">
              <i className="fas fa-arrow-left"></i>
              Back to Movies
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-detail-page">
      <div className="movie-detail-container">
        {/* Backdrop */}
        {movie.backdrop_path && (
          <div className="movie-backdrop">
            <img
              src={getImageUrl(movie.backdrop_path, 'original')}
              alt={movie.title}
              className="backdrop-image"
            />
            <div className="backdrop-overlay"></div>
          </div>
        )}

        {/* Movie Content */}
        <div className="movie-content">
          {/* Poster Section */}
          <div className="movie-poster-section">
            <div className="poster-container">
              <img
                src={getImageUrl(movie.poster_path)}
                alt={movie.title}
                className="movie-poster"
                onError={(e) => {
                  e.target.src = '/placeholder-poster.jpg';
                }}
              />
              
              <button
                className={`favorite-btn ${isFavorite(movie.id) ? 'active' : ''}`}
                onClick={handleFavoriteClick}
                aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
              >
                <i className={`fas fa-heart ${isFavorite(movie.id) ? 'fas' : 'far'}`}></i>
              </button>

              {currentUser && (
                <button
                  className={`watchlist-btn ${isInWatchlist ? 'active' : ''}`}
                  onClick={handleWatchlistClick}
                  aria-label={isInWatchlist ? 'Remove from watchlist' : 'Add to watchlist'}
                >
                  <i className={`fas fa-bookmark ${isInWatchlist ? 'fas' : 'far'}`}></i>
                </button>
              )}
            </div>
          </div>

          {/* Info Section */}
          <div className="movie-info-section">
            <div className="movie-header">
              <h1 className="movie-title">{movie.title}</h1>
              
              <div className="movie-meta">
                {movie.release_date && (
                  <span className="movie-year">
                    <i className="fas fa-calendar"></i>
                    {movie.release_date.split('-')[0]}
                  </span>
                )}
                
                {movie.runtime && (
                  <span className="movie-runtime">
                    <i className="fas fa-clock"></i>
                    {formatRuntime(movie.runtime)}
                  </span>
                )}
                
                <span className="movie-rating">
                  <i className="fas fa-star"></i>
                  {movie.vote_average?.toFixed(1) || 'N/A'}
                </span>
              </div>

              {movie.genres && (
                <div className="movie-genres">
                  {movie.genres.map((genre) => (
                    <span key={genre.id} className="genre-tag">
                      {genre.name}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {movie.overview && (
              <div className="movie-overview-section">
                <h3>Overview</h3>
                <p className="movie-overview">{movie.overview}</p>
              </div>
            )}

            <div className="movie-details-grid">
              {movie.release_date && (
                <div className="detail-item">
                  <i className="fas fa-calendar-alt"></i>
                  <div>
                    <div className="detail-label">Release Date</div>
                    <div className="detail-value">{formatDate(movie.release_date)}</div>
                  </div>
                </div>
              )}

              {movie.status && (
                <div className="detail-item">
                  <i className="fas fa-info-circle"></i>
                  <div>
                    <div className="detail-label">Status</div>
                    <div className="detail-value">{movie.status}</div>
                  </div>
                </div>
              )}

              {movie.original_language && (
                <div className="detail-item">
                  <i className="fas fa-language"></i>
                  <div>
                    <div className="detail-label">Original Language</div>
                    <div className="detail-value">{movie.original_language.toUpperCase()}</div>
                  </div>
                </div>
              )}

              {movie.budget && movie.budget > 0 && (
                <div className="detail-item">
                  <i className="fas fa-dollar-sign"></i>
                  <div>
                    <div className="detail-label">Budget</div>
                    <div className="detail-value">${movie.budget.toLocaleString()}</div>
                  </div>
                </div>
              )}

              {movie.revenue && movie.revenue > 0 && (
                <div className="detail-item">
                  <i className="fas fa-chart-line"></i>
                  <div>
                    <div className="detail-label">Revenue</div>
                    <div className="detail-value">${movie.revenue.toLocaleString()}</div>
                  </div>
                </div>
              )}

              {movie.vote_count && (
                <div className="detail-item">
                  <i className="fas fa-users"></i>
                  <div>
                    <div className="detail-label">Vote Count</div>
                    <div className="detail-value">{movie.vote_count.toLocaleString()}</div>
                  </div>
                </div>
              )}
            </div>

            {movie.tagline && (
              <div className="movie-tagline">
                <i className="fas fa-quote-left"></i>
                <p>"{movie.tagline}"</p>
              </div>
            )}
          </div>
        </div>

        {/* Actions Section */}
        <div className="movie-actions">
          <Link to="/" className="back-to-movies">
            <i className="fas fa-arrow-left"></i>
            Back to Movies
          </Link>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
