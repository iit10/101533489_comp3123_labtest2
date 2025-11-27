// Weather API service for OpenWeatherMap integration
console.log("=== DEBUG INFO ===");
console.log("LOADED API KEY:", process.env.REACT_APP_WEATHER_API_KEY);
console.log("API KEY LENGTH:", process.env.REACT_APP_WEATHER_API_KEY ? process.env.REACT_APP_WEATHER_API_KEY.length : "UNDEFINED");
console.log("ALL ENV VARS:", Object.keys(process.env).filter(key => key.startsWith('REACT_APP')));
console.log("==================");
const API_BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

/**
 * Fetch weather data for a specific city
 * @param {string} city - City name to fetch weather for
 * @returns {Promise<Object>} Weather data object
 */
export const getWeatherByCity = async (city) => {
  const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;
  
  if (!API_KEY) {
    console.error("API key missing or undefined. Check .env file.");
    throw new Error('API key is missing. Check your .env file and restart the server.');
  }

  // Construct API URL with city, API key, and metric units
  const url = `${API_BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`;
  
  try {
    const response = await fetch(url);
    
    // Check if the response is successful
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('City not found. Please check the city name and try again.');
      } else if (response.status === 401) {
        throw new Error('Invalid API key. Please check your API configuration.');
      } else {
        throw new Error(`Weather service error: ${response.status}`);
      }
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    // Re-throw with more specific error message
    if (error.message.includes('fetch')) {
      throw new Error('Network error. Please check your internet connection.');
    }
    throw error;
  }
};

/**
 * Get weather icon URL from OpenWeatherMap
 * @param {string} iconCode - Icon code from weather API response
 * @param {string} size - Icon size ('2x' for large, default for small)
 * @returns {string} Complete icon URL
 */
export const getWeatherIconUrl = (iconCode, size = '2x') => {
  return `http://openweathermap.org/img/wn/${iconCode}@${size}.png`;
};

/**
 * Convert temperature from Kelvin to Celsius (if needed)
 * Note: API returns Celsius when units=metric is used
 * @param {number} kelvin - Temperature in Kelvin
 * @returns {number} Temperature in Celsius
 */
export const kelvinToCelsius = (kelvin) => {
  return Math.round(kelvin - 273.15);
};

/**
 * Convert wind speed from m/s to km/h
 * @param {number} mps - Wind speed in meters per second
 * @returns {number} Wind speed in kilometers per hour
 */
export const msToKmh = (mps) => {
  return Math.round(mps * 3.6);
};

/**
 * Convert wind direction from degrees to compass direction
 * @param {number} degrees - Wind direction in degrees
 * @returns {string} Compass direction (N, NE, E, etc.)
 */
export const degreesToCompass = (degrees) => {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
};