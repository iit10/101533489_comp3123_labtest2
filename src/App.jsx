import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import { getWeatherByCity } from './api/weather';

/**
 * Main App Component - COMP3123 Lab Test 2 Weather App
 * Student ID: 101533489
 * 
 * This component manages the overall state of the weather application,
 * including weather data, loading states, and error handling.
 */
function App() {
  // State management using useState hook
  const [weatherData, setWeatherData] = useState(null); // Current weather data
  const [loading, setLoading] = useState(false); // Loading state for API calls
  const [error, setError] = useState(null); // Error state for error handling
  const [currentCity, setCurrentCity] = useState('Toronto'); // Current city being displayed

  /**
   * Fetch weather data for a specific city
   * @param {string} city - City name to fetch weather for
   */
  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      // Call weather API service
      const data = await getWeatherByCity(city);
      setWeatherData(data);
      setCurrentCity(city);
    } catch (err) {
      // Handle errors from API or network issues
      setError(err.message);
      setWeatherData(null);
    } finally {
      // Always set loading to false when request completes
      setLoading(false);
    }
  };

  /**
   * Handle search from SearchBar component
   * @param {string} city - City name from search input
   */
  const handleSearch = (city) => {
    fetchWeather(city);
  };

  /**
   * useEffect hook to load default city (Toronto) on component mount
   * This ensures the app shows weather data immediately when loaded
   */
  useEffect(() => {
    fetchWeather('Toronto'); // Default city as per requirements
  }, []); // Empty dependency array means this runs once on mount

  return (
    <div style={styles.app}>
      {/* Header Section */}
      <header style={styles.header}>
        <h1 style={styles.title}>
          ⛅ Weather App
        </h1>
        <p style={styles.subtitle}>
          COMP3123 Lab Test 2 - Student ID: 101533489
        </p>
      </header>

      {/* Main Content Container */}
      <main style={styles.main}>
        {/* Search Bar Component */}
        <SearchBar 
          onSearch={handleSearch} 
          isLoading={loading}
        />

        {/* Loading State */}
        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.loadingSpinner}></div>
            <p style={styles.loadingText}>
              Loading weather data for {currentCity}...
            </p>
          </div>
        )}

        {/* Error State */}
        {error && !loading && (
          <div style={styles.errorContainer}>
            <div style={styles.errorIcon}>❌</div>
            <h3 style={styles.errorTitle}>Weather data unavailable</h3>
            <p style={styles.errorMessage}>{error}</p>
            <button 
              style={styles.retryButton}
              onClick={() => fetchWeather(currentCity)}
            >
              Try Again
            </button>
          </div>
        )}

        {/* Weather Card - only show if we have data and no error */}
        {weatherData && !error && !loading && (
          <WeatherCard weatherData={weatherData} />
        )}

        {/* No data state (when no weather data and no error) */}
        {!weatherData && !error && !loading && (
          <div style={styles.noDataContainer}>
            <div style={styles.noDataIcon}>🌤️</div>
            <p style={styles.noDataText}>
              Search for a city to see current weather conditions
            </p>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer style={styles.footer}>
        <p style={styles.footerText}>
          Weather data powered by{' '}
          <a 
            href="https://openweathermap.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.footerLink}
          >
            OpenWeatherMap API
          </a>
        </p>
        <p style={styles.footerCopyright}>
          © 2024 COMP3123 Lab Test 2 - All rights reserved
        </p>
      </footer>
    </div>
  );
}

// Comprehensive styles for the App component
const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 50%, #6c5ce7 100%)',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica Neue", sans-serif',
  },
  header: {
    textAlign: 'center',
    padding: '2rem 1rem 1rem 1rem',
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
  },
  title: {
    fontSize: '3rem',
    fontWeight: '800',
    color: 'white',
    margin: '0 0 0.5rem 0',
    textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
  },
  subtitle: {
    fontSize: '1.1rem',
    color: 'rgba(255, 255, 255, 0.9)',
    margin: 0,
    fontWeight: '500',
  },
  main: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '2rem 1rem',
    gap: '2rem',
    maxWidth: '1200px',
    margin: '0 auto',
    width: '100%',
  },
  
  // Loading States
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3rem',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
  },
  loadingSpinner: {
    width: '50px',
    height: '50px',
    border: '4px solid rgba(116, 185, 255, 0.3)',
    borderTop: '4px solid #74b9ff',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    fontSize: '1.2rem',
    color: '#636e72',
    fontWeight: '500',
    margin: 0,
  },
  
  // Error States
  errorContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3rem',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
    textAlign: 'center',
    maxWidth: '500px',
  },
  errorIcon: {
    fontSize: '3rem',
  },
  errorTitle: {
    fontSize: '1.5rem',
    color: '#d63031',
    margin: 0,
    fontWeight: '700',
  },
  errorMessage: {
    fontSize: '1.1rem',
    color: '#636e72',
    margin: 0,
    lineHeight: '1.5',
  },
  retryButton: {
    padding: '0.75rem 2rem',
    fontSize: '1rem',
    fontWeight: '600',
    color: 'white',
    backgroundColor: '#0984e3',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    boxShadow: '0 4px 15px rgba(9, 132, 227, 0.3)',
    marginTop: '0.5rem',
  },
  
  // No Data State
  noDataContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '1rem',
    padding: '3rem',
    background: 'rgba(255, 255, 255, 0.95)',
    borderRadius: '20px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
    textAlign: 'center',
  },
  noDataIcon: {
    fontSize: '3rem',
  },
  noDataText: {
    fontSize: '1.2rem',
    color: '#636e72',
    margin: 0,
    fontWeight: '500',
  },
  
  // Footer
  footer: {
    textAlign: 'center',
    padding: '2rem 1rem',
    background: 'rgba(0, 0, 0, 0.1)',
    backdropFilter: 'blur(10px)',
    borderTop: '1px solid rgba(255, 255, 255, 0.2)',
  },
  footerText: {
    color: 'rgba(255, 255, 255, 0.9)',
    margin: '0 0 0.5rem 0',
    fontSize: '0.95rem',
  },
  footerLink: {
    color: 'white',
    textDecoration: 'none',
    fontWeight: '600',
    transition: 'color 0.3s ease',
  },
  footerCopyright: {
    color: 'rgba(255, 255, 255, 0.7)',
    margin: 0,
    fontSize: '0.85rem',
  },
};

// Add keyframe animations and additional styles
const addAnimations = () => {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
    
    .retry-button:hover {
      background-color: #74b9ff !important;
      transform: translateY(-2px);
      box-shadow: 0 6px 20px rgba(116, 185, 255, 0.4) !important;
    }
    
    .retry-button:active {
      transform: translateY(0);
    }
    
    .footer-link:hover {
      color: #74b9ff !important;
    }
    
    /* Responsive design */
    @media (max-width: 768px) {
      .app-title {
        font-size: 2.5rem !important;
      }
      
      .app-main {
        padding: 1rem !important;
      }
    }
    
    @media (max-width: 480px) {
      .app-title {
        font-size: 2rem !important;
      }
    }
  `;
  document.head.appendChild(style);
};

// Enhanced App component with CSS classes for hover effects
const AppWithStyles = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [currentCity, setCurrentCity] = useState('Toronto');

  const fetchWeather = async (city) => {
    setLoading(true);
    setError(null);
    
    try {
      const data = await getWeatherByCity(city);
      setWeatherData(data);
      setCurrentCity(city);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (city) => {
    fetchWeather(city);
  };

  useEffect(() => {
    fetchWeather('Toronto');
  }, []);

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 className="app-title" style={styles.title}>
          ⛅ Weather App
        </h1>
        <p style={styles.subtitle}>
          COMP3123 Lab Test 2 - Student ID: 101533489
        </p>
      </header>

      <main className="app-main" style={styles.main}>
        <SearchBar 
          onSearch={handleSearch} 
          isLoading={loading}
        />

        {loading && (
          <div style={styles.loadingContainer}>
            <div style={styles.loadingSpinner}></div>
            <p style={styles.loadingText}>
              Loading weather data for {currentCity}...
            </p>
          </div>
        )}

        {error && !loading && (
          <div style={styles.errorContainer}>
            <div style={styles.errorIcon}>❌</div>
            <h3 style={styles.errorTitle}>Weather data unavailable</h3>
            <p style={styles.errorMessage}>{error}</p>
            <button 
              className="retry-button"
              style={styles.retryButton}
              onClick={() => fetchWeather(currentCity)}
            >
              Try Again
            </button>
          </div>
        )}

        {weatherData && !error && !loading && (
          <WeatherCard weatherData={weatherData} />
        )}

        {!weatherData && !error && !loading && (
          <div style={styles.noDataContainer}>
            <div style={styles.noDataIcon}>🌤️</div>
            <p style={styles.noDataText}>
              Search for a city to see current weather conditions
            </p>
          </div>
        )}
      </main>

      <footer style={styles.footer}>
        <p style={styles.footerText}>
          Weather data powered by{' '}
          <a 
            href="https://openweathermap.org/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="footer-link"
            style={styles.footerLink}
          >
            OpenWeatherMap API
          </a>
        </p>
        <p style={styles.footerCopyright}>
          © 2024 COMP3123 Lab Test 2 - All rights reserved
        </p>
      </footer>
    </div>
  );
};

// Add styles when component is first imported
if (typeof window !== 'undefined') {
  addAnimations();
}

export default AppWithStyles;