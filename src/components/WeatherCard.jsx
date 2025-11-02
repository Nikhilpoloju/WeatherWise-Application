import React from 'react';
import WeatherCloudy from '../assets/weather-cloudy.png'

const WeatherCard = ({ weatherDetails }) => {
    console.log(weatherDetails);

    const getWindDirection = (degree) => {
    const directions = ["North", "NorthEast", "East", "SouthEast", "South", "SouthWest", "West", "NorthWest"];
    const index = Math.round(degree / 45) % 8;
    return directions[index];
  };

   const convertToKmh = (speed) => (speed * 3.6).toFixed(1);

    return (
        <div className="weather-section">
            <div className="weather-card">
                <div className="weather-temp-c">
                    {weatherDetails.main.temp}<sup>°</sup>C
                </div>

                <div className="weather-temp-range">
                <span>💨 Wind: {convertToKmh(weatherDetails.wind.speed)} km/h</span>
                <span> | </span>
                <span>🧭 {getWindDirection(weatherDetails.wind.deg)}</span>
                </div>


                <div className="weather-info">
                    <span>💧{weatherDetails.main.humidity}%</span>
                    <span> | </span>
                    <span>☁️{weatherDetails.clouds.all}%</span>
                </div>

                <div className="weather-location">
                    📍{weatherDetails.name}, {weatherDetails.sys.country}
                </div>
                <div className="weather-avatar">
                    <img src={WeatherCloudy} alt=""/>
                </div>
            </div>
        </div>
    );
};

export default WeatherCard;

