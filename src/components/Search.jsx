    import React from "react";
    import axios from "axios";

    const Search = ({ setWeatherDetails }) => {
    const [search, setSearch] = React.useState("");

    const handleInput = (e) => {
        setSearch(e.target.value);
        setWeatherDetails(null);
    };

    

    const handleKeydown = async (e) => {
        if (e.key !== "Enter") return;

        const apiKey = import.meta.env.VITE_API_KEY;
        const city = search.trim();
        if (!city) return;

        const options = {
        method: "GET",
        url: "https://api.openweathermap.org/data/2.5/weather",
        params: {
            q: city,
            appid: apiKey,
            units: "metric",
        },
        };

        try {
        const response = await axios.request(options);
        console.log(response.data);
        setWeatherDetails(response.data);
        } catch (error) {
        console.error("Error fetching weather data:", error);
        }
    };

    return (
        <div className="search-section">
        <div className="search-container">
            <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="w-6 h-6"
            >
            <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            ></path>
            </svg>

            <input
            type="text"
            placeholder="Search for city"
            onChange={handleInput}
            onKeyDown={handleKeydown}
            />
        </div>
        </div>
    );
    };

    export default Search;
