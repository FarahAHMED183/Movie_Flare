import { SET_THEME, TOGGLE_THEME } from './themeActions';

// Get initial theme from localStorage or default to 'auto'
const getInitialTheme = () => {
  const savedSettings = JSON.parse(localStorage.getItem('userSettings') || '{}');
  return savedSettings.theme || 'auto';
};

// Determine if dark mode should be active
const isDarkMode = (theme) => {
  if (theme === 'dark') return true;
  if (theme === 'light') return false;
  if (theme === 'auto') {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  }
  return false;
};

const initialState = {
  theme: getInitialTheme(),
  isDarkMode: isDarkMode(getInitialTheme())
};

const themeReducer = (state = initialState, action) => {
  switch (action.type) {
    case SET_THEME:
      const newTheme = action.payload;
      const newIsDarkMode = isDarkMode(newTheme);
      
      // Save to localStorage
      const savedSettings = JSON.parse(localStorage.getItem('userSettings') || '{}');
      localStorage.setItem('userSettings', JSON.stringify({
        ...savedSettings,
        theme: newTheme
      }));
      
      // Apply theme class to body immediately
      if (newIsDarkMode) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
      } else {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
      }
      
      return {
        ...state,
        theme: newTheme,
        isDarkMode: newIsDarkMode
      };
      
    case TOGGLE_THEME:
      const toggledTheme = state.isDarkMode ? 'light' : 'dark';
      const toggledIsDarkMode = isDarkMode(toggledTheme);
      
      // Save to localStorage
      const currentSettings = JSON.parse(localStorage.getItem('userSettings') || '{}');
      localStorage.setItem('userSettings', JSON.stringify({
        ...currentSettings,
        theme: toggledTheme
      }));
      
      // Apply theme class to body immediately
      if (toggledIsDarkMode) {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
      } else {
        document.body.classList.add('light-theme');
        document.body.classList.remove('dark-theme');
      }
      
      return {
        ...state,
        theme: toggledTheme,
        isDarkMode: toggledIsDarkMode
      };
      
    default:
      return state;
  }
};

export default themeReducer; 