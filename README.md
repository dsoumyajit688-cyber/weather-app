# 🌦️ Weather App

A responsive weather application built using **React.js, Material UI, Node.js, and Express.js** that provides real-time weather information based on the user's current location or a searched city.

## ✨ Features

- **GPS Location:** Automatically detects the user's current location.
- **City Search:** Search weather information for cities worldwide.
- **Real-Time Weather:** Displays temperature, humidity, feels-like temperature, and minimum/maximum temperature.
- **Responsive UI:** Clean and user-friendly interface.
- **Secure API Integration:** Weather API requests are handled through a Node.js backend.
- **Error Handling:** Handles invalid city names and API errors.

## 🛠️ Tech Stack

- **Frontend:** React.js, Vite, Material UI
- **Backend:** Node.js, Express.js
- **API:** OpenWeatherMap API
- **HTTP Requests:** Axios / Fetch
- **Deployment:** Vercel (Frontend), Render (Backend)

## 📁 Project Structure

```text
weather-app/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── public/
│
├── src/
│   ├── App.jsx
│   ├── WeatherApp.jsx
│   ├── SearchBox.jsx
│   ├── InfoBox.jsx
│   ├── SearchBox.css
│   ├── InfoBox.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── eslint.config.js
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## ⚙️ Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/dsoumyajit688-cyber/weather-app.git
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file inside the `Backend` folder:

   ```env
   WEATHER_API_KEY=your_api_key
   ```

4. Install backend dependencies:

   ```bash
   cd Backend
   npm install
   ```

5. Start the backend:

   ```bash
   node server.js
   ```

6. Start the frontend from the project root in another terminal:

   ```bash
   npm run dev
   ```

## 🔐 Environment Variables

The backend requires an OpenWeatherMap API key.

- `WEATHER_API_KEY` – Your OpenWeatherMap API key.

## 🚀 Deployment

- Frontend: Vercel
- Backend: Render

## 👨‍💻 Developer

**Soumyajit Das**

GitHub: https://github.com/dsoumyajit688-cyber/weather-app
