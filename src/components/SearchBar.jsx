import React, { useState } from 'react';

/**
 * SearchBar Component - Allows users to search for weather in different cities
 * @param {Object} props - Component props
 * @param {Function} props.onSearch - Callback function called when user searches for a city
 * @param {boolean} props.isLoading - Whether the app is currently loading weather data
 */
const SearchBar = ({ onSearch, isLoading }) => {
  // State to manage the search input value
  const [searchTerm, setSearchTerm] = useState('');

  /**
   * Handle form submission
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Trim whitespace and check if search term is not empty
    const trimmedTerm = searchTerm.trim();
    if (trimmedTerm && onSearch) {
      onSearch(trimmedTerm);
      // Clear the search input after search
      setSearchTerm('');
    }
  };

  /**
   * Handle input change
   * @param {Event} e - Input change event
   */
  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputContainer}>
          <input
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            placeholder="Enter city name..."
            style={styles.input}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            style={{
              ...styles.button,
              ...(isLoading ? styles.buttonDisabled : {})
            }}
            disabled={isLoading || !searchTerm.trim()}
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
    </div>
  );
};

// Inline styles for the SearchBar component
const styles = {
  container: {
    marginBottom: '2rem',
    width: '100%',
    maxWidth: '500px',
  },
  form: {
    width: '100%',
  },
  inputContainer: {
    display: 'flex',
    gap: '0.5rem',
    width: '100%',
  },
  input: {
    flex: 1,
    padding: '0.75rem 1rem',
    fontSize: '1rem',
    border: '2px solid #e1e8ed',
    borderRadius: '25px',
    outline: 'none',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
  },
  button: {
    padding: '0.75rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#0984e3',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 10px rgba(9, 132, 227, 0.3)',
    minWidth: '100px',
  },
  buttonDisabled: {
    backgroundColor: '#b2bec3',
    cursor: 'not-allowed',
    boxShadow: '0 2px 5px rgba(0, 0, 0, 0.1)',
  },
};

// Add hover effects through CSS-in-JS (for better UX)
const addHoverStyles = () => {
  const style = document.createElement('style');
  style.textContent = `
    .search-input:hover {
      border-color: #74b9ff !important;
      transform: translateY(-1px);
    }
    .search-input:focus {
      border-color: #0984e3 !important;
      transform: translateY(-1px);
      box-shadow: 0 4px 20px rgba(9, 132, 227, 0.2) !important;
    }
    .search-button:hover:not(:disabled) {
      background-color: #74b9ff !important;
      transform: translateY(-2px);
      box-shadow: 0 4px 20px rgba(116, 185, 255, 0.4) !important;
    }
    .search-button:active:not(:disabled) {
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);
};

// Add hover styles when component is first imported
if (typeof window !== 'undefined') {
  addHoverStyles();
}

// Enhanced SearchBar with CSS classes for hover effects
const SearchBarWithHover = ({ onSearch, isLoading }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTerm = searchTerm.trim();
    if (trimmedTerm && onSearch) {
      onSearch(trimmedTerm);
      setSearchTerm('');
    }
  };

  const handleInputChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div style={styles.container}>
      <form onSubmit={handleSubmit} style={styles.form}>
        <div style={styles.inputContainer}>
          <input
            type="text"
            value={searchTerm}
            onChange={handleInputChange}
            placeholder="Enter city name..."
            className="search-input"
            style={styles.input}
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="search-button"
            style={{
              ...styles.button,
              ...(isLoading ? styles.buttonDisabled : {})
            }}
            disabled={isLoading || !searchTerm.trim()}
          >
            {isLoading ? 'Searching...' : 'Search'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchBarWithHover;