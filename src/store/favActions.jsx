export const addToFavorites = (movie) => {
  return {
    type: 'ADD_FAVORITE',
    payload: movie,
  };
};

export const removeFromFavorites = (movieId) => {
  return {
    type: 'REMOVE_FAVORITE',
    payload: movieId,
  };
};

// Keep the old names for backward compatibility
export const addFavorite = (movie) => {
  return {
    type: 'ADD_FAVORITE',
    payload: movie,
  };
};

export const removeFavorite = (movie) => {
  return {
    type: 'REMOVE_FAVORITE',
    payload: movie,
  };
};
  