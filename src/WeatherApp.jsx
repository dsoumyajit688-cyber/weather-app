import { useState, useEffect } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    function updateInfo(newInfo) {
        setWeatherInfo(newInfo);
        setError("");
    }

    useEffect(() => {
        if (!navigator.geolocation) {
            setError("Geolocation is not supported by your browser.");
            setLoading(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                try {
                    const { latitude, longitude } = position.coords;

                    const response = await fetch(
                        `https://weather-app-19u5.onrender.com/api/weather/location?lat=${latitude}&lon=${longitude}`
                    );

                    const data = await response.json();

                    if (!response.ok) {
                        throw new Error(data.message || "Unable to fetch weather");
                    }

                    updateInfo({
                        city: data.name.normalize("NFD").replace(/[\u0300-\u036f]/g, ""),
                        temp: data.main.temp,
                        tempMin: data.main.temp_min,
                        tempMax: data.main.temp_max,
                        humidity: data.main.humidity,
                        feelsLike: data.main.feels_like,
                        weather: data.weather[0].description,
                    });

                } catch (err) {
                    console.error("GPS Weather Error:", err);
                    setError(err.message || "Unable to fetch your location's weather.");
                } finally {
                    setLoading(false);
                }
            },
            () => {
                setError("Location permission denied. Please search for a city.");
                setLoading(false);
            }
        );
    }, []);

    return (
        <div style={{ textAlign: "center" }}>
            <h2>Weather App by Sigma</h2>

            <SearchBox updateInfo={updateInfo} />

            {loading && <p>Fetching your location's weather...</p>}

            {error && <p style={{ color: "red" }}>{error}</p>}

            {weatherInfo && <InfoBox info={weatherInfo} />}
        </div>
    );
}
