const express = require("express");
const cors = require("cors");
const axios = require("axios");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const API_KEY = process.env.WEATHER_API_KEY;

app.get("/api/weather", async (req, res) => {
    try {
        const city = req.query.city?.trim();

        if (!city) {
            return res.status(400).json({
                message: "Please enter a city name"
            });
        }

        const geoResponse = await axios.get(
            "https://api.openweathermap.org/geo/1.0/direct",
            {
                params: {
                    q: city,
                    limit: 1,
                    appid: API_KEY
                }
            }
        );

        if (geoResponse.data.length === 0) {
            return res.status(404).json({
                message: "No such place exists!"
            });
        }

        const { lat, lon } = geoResponse.data[0];

        const weatherResponse = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    lat,
                    lon,
                    appid: API_KEY,
                    units: "metric"
                }
            }
        );

        res.json(weatherResponse.data);

    } catch (error) {
        console.error(error.response?.data || error.message);

        res.status(500).json({
            message: "Unable to fetch weather data"
        });
    }
});

app.get("/api/weather/location", async (req, res) => {
    try {
        const { lat, lon } = req.query;

        if (lat === undefined || lon === undefined) {
            return res.status(400).json({
                message: "Latitude and longitude are required"
            });
        }

        const latitude = Number(lat);
        const longitude = Number(lon);

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude) ||
            latitude < -90 || latitude > 90 ||
            longitude < -180 || longitude > 180
        ) {
            return res.status(400).json({
                message: "Invalid coordinates"
            });
        }

        const weatherResponse = await axios.get(
            "https://api.openweathermap.org/data/2.5/weather",
            {
                params: {
                    lat: latitude,
                    lon: longitude,
                    appid: API_KEY,
                    units: "metric"
                }
            }
        );

        res.json(weatherResponse.data);

    } catch (error) {
        console.error(error.response?.data || error.message);

        res.status(500).json({
            message: "Unable to fetch location weather"
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
