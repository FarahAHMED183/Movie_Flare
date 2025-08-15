import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addFavorite, removeFavorite } from './store/favActions';
import { createApiOptions, getImageUrl } from './config/api';

function MovieList() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.favorites);

  useEffect(() => {
    setLoading(true);
    const options = createApiOptions('/movie/popular', { page: 1 });
    axios
      .request(options)
      .then(response => {
        setMovies(response.data.results);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, []);

  const isFavorite = (movieId) => {
    return favorites.some((movie) => movie.id === movieId);
  };

  const handleFavoriteClick = (movie, e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (isFavorite(movie.id)) {
      dispatch(removeFavorite(movie)); 
    } else {
      dispatch(addFavorite(movie)); 
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
          <p>Loading movies...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="movie-list-container">
      <ul className="movie-grid">
        {movies.map((movie) => (
          <li className="movieItem" key={movie.id}>
            <Link to={`/movie/${movie.id}`} className="movie-link">
              <div className="movie-image-container">
                <img
                  src={getImageUrl(movie.poster_path)}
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
              className={`favorite-btn ${isFavorite(movie.id) ? 'active' : ''}`}
              onClick={(e) => handleFavoriteClick(movie, e)}
              aria-label={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
            >
              {isFavorite(movie.id) ? (
                <i className="fas fa-heart"></i>
              ) : (
                <i className="far fa-heart"></i>
              )}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MovieList;
