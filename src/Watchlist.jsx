import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToFavorites, removeFromFavorites } from './store/favActions';
import './Watchlist.css';

const Watchlist = () => {
  const [watchlist, setWatchlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const dispatch = useDispatch();
  const favorites = useSelector(state => state.favorites.favorites);
  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    setCurrentUser(user);
    
    if (!user) {
      navigate('/Login');
      return;
    }
    
    loadWatchlist();
  }, [navigate]);

  const loadWatchlist = () => {
    const userWatchlist = JSON.parse(localStorage.getItem('watchlist') || '[]');
    setWatchlist(userWatchlist);
    setLoading(false);
  };

  const removeFromWatchlist = (movieId) => {
    const updatedWatchlist = watchlist.filter(movie => movie.id !== movieId);
    localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
    setWatchlist(updatedWatchlist);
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

  const markAsWatched = (movieId) => {
    const updatedWatchlist = watchlist.map(movie => 
      movie.id === movieId 
        ? { ...movie, watched: !movie.watched }
        : movie
    );
    localStorage.setItem('watchlist', JSON.stringify(updatedWatchlist));
    setWatchlist(updatedWatchlist);
  };

  const clearWatched = () => {
    const unwatchedMovies = watchlist.filter(movie => !movie.watched);
    localStorage.setItem('watchlist', JSON.stringify(unwatchedMovies));
    setWatchlist(unwatchedMovies);
  };

  const sortWatchlist = (sortBy) => {
    const sorted = [...watchlist].sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title);
        case 'rating':
          return (b.vote_average || 0) - (a.vote_average || 0);
        case 'year':
          return (b.release_date || '').localeCompare(a.release_date || '');
        case 'added':
          return (b.addedAt || 0) - (a.addedAt || 0);
        default:
          return 0;
      }
    });
    setWatchlist(sorted);
  };

  if (!currentUser) {
    return null; // Will redirect to login
  }

  if (loading) {
    return (
      <div className="watchlist-container">
        <div className="loading-container">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading your watchlist...</p>
        </div>
      </div>
    );
  }

  const watchedCount = watchlist.filter(movie => movie.watched).length;
  const unwatchedCount = watchlist.length - watchedCount;

  return (
    <div className="watchlist-container">
      <div className="watchlist-header">
        <h1>
          <i className="fas fa-bookmark"></i>
          My Watchlist
        </h1>
        <p>Movies you want to watch</p>
      </div>

      {watchlist.length === 0 ? (
        <div className="empty-watchlist">
          <i className="fas fa-bookmark"></i>
          <h2>Your watchlist is empty</h2>
          <p>Start adding movies to your watchlist to keep track of what you want to watch!</p>
          <Link to="/" className="browse-btn">
            <i className="fas fa-film"></i>
            Browse Movies
          </Link>
        </div>
      ) : (
        <>
          <div className="watchlist-stats">
            <div className="stat-item">
              <i className="fas fa-list"></i>
              <span>Total: {watchlist.length}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-eye"></i>
              <span>Watched: {watchedCount}</span>
            </div>
            <div className="stat-item">
              <i className="fas fa-clock"></i>
              <span>To Watch: {unwatchedCount}</span>
            </div>
          </div>

          <div className="watchlist-controls">
            <div className="sort-controls">
              <label>Sort by:</label>
              <select onChange={(e) => sortWatchlist(e.target.value)}>
                <option value="added">Recently Added</option>
                <option value="title">Title</option>
                <option value="rating">Rating</option>
                <option value="year">Year</option>
              </select>
            </div>
            
            {watchedCount > 0 && (
              <button onClick={clearWatched} className="clear-watched-btn">
                <i className="fas fa-trash"></i>
                Clear Watched
              </button>
            )}
          </div>

          <div className="watchlist-grid">
            {watchlist.map((movie) => (
              <div key={movie.id} className={`watchlist-movie-item ${movie.watched ? 'watched' : ''}`}>
                <Link to={`/movie/${movie.id}`} className="movie-link">
                  <div className="movie-image-container">
                    <img
                      src={
                        movie.poster_path
                          ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                          : '/placeholder-poster.jpg'
                      }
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
                        {movie.watched && (
                          <div className="watched-badge">
                            <i className="fas fa-check"></i>
                            Watched
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </Link>
                
                <div className="movie-actions">
                  <button
                    className={`favorite-btn ${isFavorite(movie.id) ? 'active' : ''}`}
                    onClick={(e) => handleFavoriteClick(e, movie)}
                    aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
                  >
                    <i className={`fas fa-heart ${isFavorite(movie.id) ? 'fas' : 'far'}`}></i>
                  </button>
                  
                  <button
                    className={`watch-btn ${movie.watched ? 'watched' : ''}`}
                    onClick={() => markAsWatched(movie.id)}
                    aria-label={movie.watched ? 'Mark as unwatched' : 'Mark as watched'}
                  >
                    <i className={`fas ${movie.watched ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                  
                  <button
                    className="remove-btn"
                    onClick={() => removeFromWatchlist(movie.id)}
                    aria-label="Remove from watchlist"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Watchlist; 