import React from 'react';
import { getWeatherIconUrl, msToKmh, degreesToCompass } from '../api/weather';

/**
 * WeatherCard Component - Displays weather information in a beautiful card layout
 * @param {Object} props - Component props
 * @param {Object} props.weatherData - Weather data object from OpenWeatherMap API
 */
const WeatherCard = ({ weatherData }) => {
  // If no weather data is provided, don't render anything
  if (!weatherData) {
    return null;
  }

  // Extract data from weatherData object for easier access
  const {
    name,
    sys,
    main,
    weather,
    wind,
    clouds,
    visibility,
    dt
  } = weatherData;

  // Get primary weather condition
  const primaryWeather = weather[0];
  
  // Format date from timestamp
  const date = new Date(dt * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div style={styles.card}>
      {/* Header Section - Location and Date */}
      <div style={styles.header}>
        <h1 style={styles.cityName}>{name}, {sys.country}</h1>
        <p style={styles.date}>{date}</p>
      </div>

      {/* Main Weather Section */}
      <div style={styles.mainWeather}>
        <div style={styles.temperatureSection}>
          <img 
            src={getWeatherIconUrl(primaryWeather.icon)} 
            alt={primaryWeather.description}
            style={styles.weatherIcon}
          />
          <div style={styles.temperatureInfo}>
            <span style={styles.temperature}>{Math.round(main.temp)}°C</span>
            <p style={styles.weatherDescription}>
              {primaryWeather.description.charAt(0).toUpperCase() + primaryWeather.description.slice(1)}
            </p>
          </div>
        </div>
        
        <div style={styles.feelsLike}>
          <p>Feels like {Math.round(main.feels_like)}°C</p>
        </div>
      </div>

      {/* Temperature Range */}
      <div style={styles.temperatureRange}>
        <div style={styles.tempRangeItem}>
          <span style={styles.tempLabel}>High</span>
          <span style={styles.tempValue}>{Math.round(main.temp_max)}°C</span>
        </div>
        <div style={styles.tempRangeItem}>
          <span style={styles.tempLabel}>Low</span>
          <span style={styles.tempValue}>{Math.round(main.temp_min)}°C</span>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div style={styles.detailsGrid}>
        <div style={styles.detailItem}>
          <div style={styles.detailIcon}>💧</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Humidity</span>
            <span style={styles.detailValue}>{main.humidity}%</span>
          </div>
        </div>

        <div style={styles.detailItem}>
          <div style={styles.detailIcon}>🌪️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Wind</span>
            <span style={styles.detailValue}>
              {msToKmh(wind.speed)} km/h {wind.deg ? degreesToCompass(wind.deg) : ''}
            </span>
          </div>
        </div>

        <div style={styles.detailItem}>
          <div style={styles.detailIcon}>🌡️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Pressure</span>
            <span style={styles.detailValue}>{main.pressure} hPa</span>
          </div>
        </div>

        <div style={styles.detailItem}>
          <div style={styles.detailIcon}>👁️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Visibility</span>
            <span style={styles.detailValue}>{(visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>

        <div style={styles.detailItem}>
          <div style={styles.detailIcon}>☁️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Cloudiness</span>
            <span style={styles.detailValue}>{clouds.all}%</span>
          </div>
        </div>

        {/* Show sea level pressure if available */}
        {main.sea_level && (
          <div style={styles.detailItem}>
            <div style={styles.detailIcon}>🌊</div>
            <div style={styles.detailInfo}>
              <span style={styles.detailLabel}>Sea Level</span>
              <span style={styles.detailValue}>{main.sea_level} hPa</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Comprehensive styles for the WeatherCard component
const styles = {
  card: {
    background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.9) 100%)',
    borderRadius: '20px',
    padding: '2rem',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    maxWidth: '600px',
    width: '100%',
    margin: '0 auto',
    color: '#2d3436',
  },
  header: {
    textAlign: 'center',
    marginBottom: '2rem',
    borderBottom: '2px solid rgba(116, 185, 255, 0.2)',
    paddingBottom: '1rem',
  },
  cityName: {
    fontSize: '2rem',
    fontWeight: '700',
    margin: '0 0 0.5rem 0',
    color: '#0984e3',
    textShadow: '0 2px 4px rgba(9, 132, 227, 0.1)',
  },
  date: {
    fontSize: '1rem',
    color: '#636e72',
    margin: 0,
    fontWeight: '500',
  },
  mainWeather: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    marginBottom: '2rem',
  },
  temperatureSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1rem',
  },
  weatherIcon: {
    width: '100px',
    height: '100px',
    filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.1))',
  },
  temperatureInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
  },
  temperature: {
    fontSize: '4rem',
    fontWeight: '700',
    color: '#0984e3',
    textShadow: '0 2px 4px rgba(9, 132, 227, 0.1)',
    lineHeight: '1',
  },
  weatherDescription: {
    fontSize: '1.2rem',
    color: '#636e72',
    margin: '0.5rem 0 0 0',
    fontWeight: '500',
    textAlign: 'center',
  },
  feelsLike: {
    fontSize: '1.1rem',
    color: '#74b9ff',
    fontWeight: '500',
    margin: 0,
  },
  temperatureRange: {
    display: 'flex',
    justifyContent: 'space-around',
    marginBottom: '2rem',
    padding: '1rem',
    background: 'rgba(116, 185, 255, 0.1)',
    borderRadius: '15px',
    border: '1px solid rgba(116, 185, 255, 0.2)',
  },
  tempRangeItem: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.25rem',
  },
  tempLabel: {
    fontSize: '0.9rem',
    color: '#636e72',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  tempValue: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: '#0984e3',
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
    gap: '1rem',
  },
  detailItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0.75rem',
    background: 'rgba(255, 255, 255, 0.6)',
    borderRadius: '12px',
    border: '1px solid rgba(0, 0, 0, 0.05)',
    transition: 'all 0.3s ease',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.05)',
  },
  detailIcon: {
    fontSize: '1.5rem',
    minWidth: '30px',
    textAlign: 'center',
  },
  detailInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.25rem',
  },
  detailLabel: {
    fontSize: '0.85rem',
    color: '#636e72',
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
  },
  detailValue: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#2d3436',
  },
};

// Add hover effects for detail items
const addDetailItemHover = () => {
  const style = document.createElement('style');
  style.textContent = `
    .weather-detail-item:hover {
      transform: translateY(-2px) !important;
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1) !important;
      background: rgba(255, 255, 255, 0.8) !important;
    }
  `;
  document.head.appendChild(style);
};

// Enhanced WeatherCard with hover effects
const WeatherCardWithHover = ({ weatherData }) => {
  if (!weatherData) {
    return null;
  }

  const {
    name,
    sys,
    main,
    weather,
    wind,
    clouds,
    visibility,
    dt
  } = weatherData;

  const primaryWeather = weather[0];
  
  const date = new Date(dt * 1000).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h1 style={styles.cityName}>{name}, {sys.country}</h1>
        <p style={styles.date}>{date}</p>
      </div>

      <div style={styles.mainWeather}>
        <div style={styles.temperatureSection}>
          <img 
            src={getWeatherIconUrl(primaryWeather.icon)} 
            alt={primaryWeather.description}
            style={styles.weatherIcon}
          />
          <div style={styles.temperatureInfo}>
            <span style={styles.temperature}>{Math.round(main.temp)}°C</span>
            <p style={styles.weatherDescription}>
              {primaryWeather.description.charAt(0).toUpperCase() + primaryWeather.description.slice(1)}
            </p>
          </div>
        </div>
        
        <div style={styles.feelsLike}>
          <p>Feels like {Math.round(main.feels_like)}°C</p>
        </div>
      </div>

      <div style={styles.temperatureRange}>
        <div style={styles.tempRangeItem}>
          <span style={styles.tempLabel}>High</span>
          <span style={styles.tempValue}>{Math.round(main.temp_max)}°C</span>
        </div>
        <div style={styles.tempRangeItem}>
          <span style={styles.tempLabel}>Low</span>
          <span style={styles.tempValue}>{Math.round(main.temp_min)}°C</span>
        </div>
      </div>

      <div style={styles.detailsGrid}>
        <div className="weather-detail-item" style={styles.detailItem}>
          <div style={styles.detailIcon}>💧</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Humidity</span>
            <span style={styles.detailValue}>{main.humidity}%</span>
          </div>
        </div>

        <div className="weather-detail-item" style={styles.detailItem}>
          <div style={styles.detailIcon}>🌪️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Wind</span>
            <span style={styles.detailValue}>
              {msToKmh(wind.speed)} km/h {wind.deg ? degreesToCompass(wind.deg) : ''}
            </span>
          </div>
        </div>

        <div className="weather-detail-item" style={styles.detailItem}>
          <div style={styles.detailIcon}>🌡️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Pressure</span>
            <span style={styles.detailValue}>{main.pressure} hPa</span>
          </div>
        </div>

        <div className="weather-detail-item" style={styles.detailItem}>
          <div style={styles.detailIcon}>👁️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Visibility</span>
            <span style={styles.detailValue}>{(visibility / 1000).toFixed(1)} km</span>
          </div>
        </div>

        <div className="weather-detail-item" style={styles.detailItem}>
          <div style={styles.detailIcon}>☁️</div>
          <div style={styles.detailInfo}>
            <span style={styles.detailLabel}>Cloudiness</span>
            <span style={styles.detailValue}>{clouds.all}%</span>
          </div>
        </div>

        {main.sea_level && (
          <div className="weather-detail-item" style={styles.detailItem}>
            <div style={styles.detailIcon}>🌊</div>
            <div style={styles.detailInfo}>
              <span style={styles.detailLabel}>Sea Level</span>
              <span style={styles.detailValue}>{main.sea_level} hPa</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Add hover styles when component is first imported
if (typeof window !== 'undefined') {
  addDetailItemHover();
}

export default WeatherCardWithHover;