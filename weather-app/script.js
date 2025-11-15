const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");
const resultBox = document.getElementById("weather-result");
const errorMsg = document.getElementById("error-message");

const cityName = document.getElementById("city-name");
const weatherIcon = document.getElementById("weather-icon");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const API_KEY = "2d4846af2bab4934a418566aa18b9c8c"; 
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (!city) return;

  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error("City not found");

    const data = await res.json();
    cityName.textContent = data.name;
    description.textContent = data.weather[0].description;
    temp.textContent = Math.round(data.main.temp);
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    resultBox.classList.remove("hidden");
    errorMsg.classList.add("hidden");
  } catch (err) {
    resultBox.classList.add("hidden");
    errorMsg.textContent = err.message;
    errorMsg.classList.remove("hidden");
  }
});
