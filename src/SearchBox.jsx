import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import { useState } from 'react';

export default function SearchBox({ updateInfo }) {
    const [city, setCity] = useState("");
    const [error, setError] = useState(false);

    async function getWeatherInfo() {
        const response = await fetch(
            `https://weather-app-19u5.onrender.com/api/weather?city=${encodeURIComponent(city)}`
        );

        const jsonResponse = await response.json();

        if (!response.ok) {
            throw new Error(jsonResponse.message || "Weather not found");
        }

        let result = {
            city: city.trim(),
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        };

        return result;
    }

    function handleChange(event) {
        setCity(event.target.value);
        setError(false);
    }

    async function handleSubmit(event) {
        event.preventDefault();

        try {
            let newInfo = await getWeatherInfo();

            updateInfo(newInfo);
            setError(false);
            setCity("");

        } catch (error) {
            setError(true);
        }
    }

    return (
        <div className='searchBox'>
            <form onSubmit={handleSubmit}>
                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    value={city}
                    onChange={handleChange}
                    required
                />

                <br />
                <br />

                <Button variant="contained" type="submit">
                    Search
                </Button>

                {error && (
                    <p style={{ color: "red" }}>
                        No such place exists!
                    </p>
                )}
            </form>
        </div>
    );
}
