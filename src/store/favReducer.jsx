const initialState = {
  favorites: [],
};

const favReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'ADD_FAVORITE':
      return {
        ...state,
        favorites: [...state.favorites, action.payload],
      };
    case 'REMOVE_FAVORITE':
      // Handle both movie object and movieId
      const movieId = typeof action.payload === 'object' ? action.payload.id : action.payload;
      return {
        ...state,
        favorites: state.favorites.filter((movie) => movie.id !== movieId),
      };
    default:
      return state;
  }
};

export default favReducer;