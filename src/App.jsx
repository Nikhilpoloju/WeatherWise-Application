import React from 'react';
import WeatherCard from './components/WeatherCard';
import Header from './components/Header';
import Search from './components/Search';
import Footer from './components/Footer';
import './App.css'
const App = () => {
    const [weatherDetails, setWeatherDetails] = React.useState(null);
    return (
        <div className='app'>
            <div className='app-container'>
            <Header />
            <Search setWeatherDetails={setWeatherDetails} />
            {weatherDetails && <WeatherCard weatherDetails={weatherDetails} />}
            </div>
        </div>
    )
}

export default App
