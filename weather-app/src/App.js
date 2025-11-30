import { useEffect, useState } from "react";
import "./index.css";

function App() {
  const API_KEY = "2d4846af2bab4934a418566aa18b9c8c";

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Ask for location permission on load
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchByLocation(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      () => {
        setError("Location permission denied. Please search manually.");
        setLoading(false);
      }
    );
  }, []);

  // Fetch weather using latitude & longitude
  async function fetchByLocation(lat, lon) {
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );
      const data = await res.json();
      setWeather(data);
      setLoading(false);
    } catch {
      setError("Failed to load weather.");
      setLoading(false);
    }
  }

  // Fetch weather using search city
  async function fetchByCity(e) {
    e.preventDefault();
    if (!city) return;

    try {
      setLoading(true);
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!res.ok) throw new Error("City not found");

      const data = await res.json();
      setWeather(data);
      setError("");
      setCity("");
      setLoading(false);
    } catch (err) {
      setWeather(null);
      setError(err.message);
      setLoading(false);
    }
  }

  return (
    <div className="weather-app">
      <div className="weather-card">
        <h1>🌤 Weather App</h1>

        {/* SEARCH */}
        <form onSubmit={fetchByCity} className="weather-form">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />
          <button>Search</button>
        </form>

        {/* LOADING */}
        {loading && <p className="info">Fetching weather...</p>}

        {/* ERROR */}
        {error && <p className="error">{error}</p>}

        {/* WEATHER RESULT */}
        {weather && !loading && (
          <div className="result">
            <h2>{weather.name}</h2>
            <img
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="icon"
            />

            <p className="desc">{weather.weather[0].description}</p>

            <div className="stats">
              <p>🌡 {Math.round(weather.main.temp)}°C</p>
              <p>💧 {weather.main.humidity}%</p>
              <p>🌬 {weather.wind.speed} km/h</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
