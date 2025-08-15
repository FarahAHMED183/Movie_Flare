import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { removeFavorite } from './store/favActions'; 

function Favorites() {
  const favorites = useSelector((state) => state.favorites.favorites);
  const dispatch = useDispatch();

  const handleFavoriteClick = (movie, e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(removeFavorite(movie)); 
  };

  return (
    <div className="favorites-container">
      {favorites.length === 0 ? (
        <div className="empty-favorites">
          <i className="fas fa-heart-broken"></i>
          <h2>No favorites yet</h2>
          <p>Start adding movies to your favorites to see them here!</p>
          <Link to="/" className="browse-btn">
            <i className="fas fa-film"></i>
            Browse Movies
          </Link>
        </div>
      ) : (
        <ul className="movie-grid">
          {favorites.map((movie) => (
            <li className="movieItem" key={movie.id}>
              <Link to={`/movie/${movie.id}`} className="movie-link">
                <div className="movie-image-container">
                  <img
                    src={`https://image.tmdb.org/t/p/w500/${movie.poster_path}`}
                    alt={movie.title}
                    className="movie-poster"
                    loading="lazy"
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
                className="favorite-btn active"
                onClick={(e) => handleFavoriteClick(movie, e)}
                aria-label="Remove from favorites"
              >
                <i className="fas fa-heart"></i>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Favorites;
