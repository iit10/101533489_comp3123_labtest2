# COMP3123 – Lab Test 2  
Student: Omar Romero Garcia  
Student ID: 101533489  

# Weather Application – Lab Test 2  
This project is a weather information application built using React and the OpenWeatherMap API. It allows users to search for the current weather in any city and displays detailed weather metrics.  

## Overview  
The application retrieves weather data from the OpenWeatherMap Current Weather API and displays information such as temperature, humidity, wind speed, pressure, cloudiness, visibility, and more. The interface is responsive and loads Toronto as the default city when the application starts.  

## Postman API Testing  
The API was tested using Postman before integration. Example request:  
GET https://api.openweathermap.org/data/2.5/weather?q=Toronto&appid=YOUR_API_KEY&units=metric  
A successful test returned a 200 OK response, confirming that the endpoint and API key were functioning correctly.  

## Technologies Used  
React, JavaScript (ES6), CSS, Node.js, OpenWeatherMap API.  

## Project Structure  
101533489_comp3123_labtest2/  
├── public/  
│   └── index.html  
├── src/  
│   ├── components/  
│   │   ├── SearchBar.jsx  
│   │   └── WeatherCard.jsx  
│   ├── api/  
│   │   └── weather.js  
│   ├── App.jsx  
│   └── index.js  
├── .env.example  
├── package.json  
└── README.md  

## Component Descriptions  
App.jsx handles the main application logic, state management, and API calls. SearchBar.jsx provides the search input functionality. WeatherCard.jsx displays all weather metrics in a structured layout. weather.js manages API requests and error handling.  

## Data Source  
Weather data is retrieved from the OpenWeatherMap Current Weather API using metric units. Weather icons are fetched from the API's icon repository.  

## How to Run the Application  
Prerequisites: Node.js and a valid OpenWeatherMap API key.  
1. Navigate to the project folder:  
cd 101533489_comp3123_labtest2  
2. Install dependencies:  
npm install  
3. Create a .env file based on .env.example and insert your API key:  
REACT_APP_WEATHER_API_KEY=your_api_key_here  

### Start the Development Server  
npm start  
The application runs at http://localhost:3000  

### Build for Production  
npm run build  

## React Concepts Used  
useState for handling component state, useEffect for loading default weather data, props for component communication, functional components, async/await for API calls.  

## Features  
Search for any city; display current temperature, humidity, wind, pressure, cloudiness, and visibility; responsive interface; error handling for invalid input or API failures.
