import { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  const getWeather = async () => {
    if (!city) return;

    setLoading(true);

    try {
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        alert("City not found");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name } = geoData.results[0];

      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        name,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
      });
    } catch (error) {
      alert("Error fetching data");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        height: "100vh",
        background: "linear-gradient(to right, #141e30, #243b55)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
      }}
    >
      <h1 style={{ fontSize: "3rem" }}>🌦 Weather App</h1>

      <div style={{ marginTop: "20px" }}>
        <input
          type="text"
          placeholder="Enter city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          style={{
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            marginRight: "10px",
            width: "200px",
          }}
        />

        <button
          onClick={getWeather}
          style={{
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            background: "#00c6ff",
            color: "black",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Get Weather
        </button>
      </div>

      {loading && <p style={{ marginTop: "20px" }}>Loading...</p>}

      {weather && !loading && (
        <div
          style={{
            marginTop: "30px",
            background: "rgba(255,255,255,0.1)",
            padding: "20px",
            borderRadius: "15px",
            textAlign: "center",
            width: "250px",
          }}
        >
          <h2>{weather.name}</h2>
          <p style={{ fontSize: "1.5rem" }}>🌡 {weather.temp}°C</p>
          <p>💨 Wind: {weather.wind} km/h</p>
        </div>
      )}
    </div>
  );
}

export default App;