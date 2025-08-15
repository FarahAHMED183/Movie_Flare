// TMDB API Configuration
export const TMDB_CONFIG = {
  // Bearer Token (preferred method - more secure)
  BEARER_TOKEN: 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZWM3YzNkZWE3MDI0YWMzNjcyNmM4YTUxOGIyNGY2NyIsIm5iZiI6MTcyNTg4MzQ3OC45MDQzNywic3ViIjoiNjZkZWUwZmQ4MDk4NjMzZGRmZWU2ZTg0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.hpjmjbe7FaegObeUA5l5M4oSAiPTFEXr2dHSjZxHgwk',
  
  // API Key (fallback method)
  API_KEY: 'YOUR_NEW_API_KEY_HERE', // Replace with your new API key
  
  // Base URLs
  BASE_URL: 'https://api.themoviedb.org/3',
  IMAGE_BASE_URL: 'https://image.tmdb.org/t/p/w500',
  IMAGE_BASE_URL_ORIGINAL: 'https://image.tmdb.org/t/p/original',
  
  // Default headers
  DEFAULT_HEADERS: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI4ZWM3YzNkZWE3MDI0YWMzNjcyNmM4YTUxOGIyNGY2NyIsIm5iZiI6MTcyNTg4MzQ3OC45MDQzNywic3ViIjoiNjZkZWUwZmQ4MDk4NjMzZGRmZWU2ZTg0Iiwic2NvcGVzIjpbImFwaV9yZWFkIl0sInZlcnNpb24iOjF9.hpjmjbe7FaegObeUA5l5M4oSAiPTFEXr2dHSjZxHgwk'
  }
};

// Helper function to create API request options
export const createApiOptions = (endpoint, params = {}) => ({
  method: 'GET',
  url: `${TMDB_CONFIG.BASE_URL}${endpoint}`,
  params: { language: 'en-US', ...params },
  headers: TMDB_CONFIG.DEFAULT_HEADERS
});

// Helper function to get image URL
export const getImageUrl = (path, size = 'w500') => {
  if (!path) return '/placeholder-poster.jpg';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}; 