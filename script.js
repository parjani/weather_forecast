
let recentCities = [];
let currentUnit = "C"; // default
let currentTempC = null; // store original temp
function searchCity() {
  const input = document.getElementById("cityInput");
  const city = input.value.trim();

  if (!city) {
    showError("Please enter a city");
    return;
  }

  addToRecent(city);
  displayWeather(city);
  fetchForecast(city);
  input.value = "";
}

function showError(message) {
  const box = document.getElementById("errorBox");
  const text = document.getElementById("errorText");

  text.innerText = message;
  box.classList.remove("hidden");

  // auto hide after 3 sec
  setTimeout(() => {
    box.classList.add("hidden");
  }, 3000);
}

function hideRightSection() {
  const rightSection = document.querySelector(".right-section");
  const mainContainer = document.getElementById("mainContainer");

  // hide right section
  rightSection.style.display = "none";

  // ✅ reset layout to center
  mainContainer.classList.remove("md:flex-row");
  mainContainer.classList.add("justify-center", "items-center");
}

async function fetchForecast(city) {
  const forecastDiv = document.getElementById("forecast");
  const fiveDayforecastDiv = document.getElementById("five-day-forecast");

  try {
    forecastDiv.innerHTML = `<p class="col-span-full text-center">Loading forecast...</p>`;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (data.cod != 200) {
      showError(data.message || "City not found");
      hideRightSection();
      return;
    }

    // Filter 1 entry per day (around 12:00 PM)
    const today = new Date().toISOString().split("T")[0];

    const dailyMap = {};

    data.list.forEach(item => {
      const date = item.dt_txt.split(" ")[0];
      const hour = new Date(item.dt_txt).getHours();

      if (date === today) return;

      if (!dailyMap[date]) {
        dailyMap[date] = item;
      } else {
        // pick entry closest to 12 PM
        const prevHour = new Date(dailyMap[date].dt_txt).getHours();

        if (Math.abs(hour - 12) < Math.abs(prevHour - 12)) {
          dailyMap[date] = item;
        }
      }
    });

    // get next 5 days
    const dailyData = Object.values(dailyMap).slice(0, 5);
    forecastDiv.innerHTML = "";

    dailyData.slice(0, 5).forEach(day => {
      const date = new Date(day.dt_txt);
      const formattedDate = date.toLocaleDateString('en-GB').replace(/\//g, '-');
      const temp = day.main.temp;
      const humidity = day.main.humidity;
      const wind = day.wind.speed;
      const condition = day.weather[0].main;
      const icon = day.weather[0].icon;

      const card = `
  <div class="min-w-[160px] bg-gray-500 hover:bg-gray-600 transition p-4 rounded-xl text-center shadow-sm">

    <p class="text-sm text-[#ececec] font-bold mb-2">
      (${formattedDate})
    </p>

    <!-- ✅ Weather Icon -->
    <img 
      src="https://openweathermap.org/img/wn/${icon}.png" 
      alt="weather icon"
      class="mx-auto"
    />

    <p class="text-lg text-[#57e5ff] font-bold mt-2">
      ${temp}°C
    </p>

    <p class="text-xs text-[#ececec] mt-1">
      <strong>Wind:</strong> ${wind} m/s
    </p>

    <p class="text-xs text-[#ececec]">
      <strong>Humidity:</strong> ${humidity}%
    </p>

  </div>
`;
      fiveDayforecastDiv.innerHTML = "5-Day Forecast"
      fiveDayforecastDiv.style.textAlign = "left"
      fiveDayforecastDiv.style.fontWeight = "bold"

      forecastDiv.innerHTML += card;
    });

  } catch (error) {
    forecastDiv.innerHTML = `<p class="text-red-300">Error loading forecast</p>`;
  }
}
function toggleUnit() {
  if (currentTempC === null) return;

  const tempElement = document.getElementById("todayTemp");

  if (currentUnit === "C") {
    const tempF = (currentTempC * 9 / 5) + 32;
    tempElement.innerText = `Temperature: ${tempF.toFixed(1)}°F`;
    currentUnit = "F";
  } else {
    tempElement.innerText = `Temperature: ${currentTempC}°C`;
    currentUnit = "C";
  }

  // ✅ update forecast also
  renderForecast();
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      position => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetchWeatherByCoords(lat, lon);
        fetchForecastByCoords(lat, lon);
      },
      error => {
        showError("Unable to fetch location. Please allow location access.");
      }
    );
  } else {
    showError("Geolocation not supported by your browser");
  }
}
function showLayout() {
  const rightSection = document.querySelector(".right-section");
  const mainContainer = document.getElementById("mainContainer");

  rightSection.style.display = "block";
  mainContainer.classList.remove("justify-center", "items-center");
  mainContainer.classList.add("md:flex-row");
}

function renderForecast() {
  const forecastDiv = document.getElementById("forecast");
  const fiveDayforecastDiv = document.getElementById("five-day-forecast");

  forecastDiv.innerHTML = "";
  fiveDayforecastDiv.innerHTML = "5-Day Forecast";

  forecastData.forEach(day => {
    const date = new Date(day.dt_txt);
    const formattedDate = date.toLocaleDateString('en-GB').replace(/\//g, '-');

    let temp = day.main.temp;
    const icon = day.weather[0].icon;

    // ✅ convert if needed
    if (currentUnit === "F") {
      temp = (temp * 9 / 5) + 32;
    }

    const card = `
  <div class="min-w-[160px] bg-gray-500 hover:bg-gray-600 transition p-4 rounded-xl text-center shadow-sm">

    <p class="text-sm text-[#ececec] font-bold mb-2">
      (${formattedDate})
    </p>

    <!-- ✅ Icon -->
    <img 
      src="https://openweathermap.org/img/wn/${icon}.png" 
      alt="weather icon"
      class="mx-auto"
    />

    <p class="text-lg text-[#57e5ff] font-bold mt-2">
      ${temp.toFixed(1)}°${currentUnit}
    </p>

    <p class="text-xs text-[#ececec] mt-1">
      <strong>Wind:</strong> ${day.wind.speed} m/s
    </p>

    <p class="text-xs text-[#ececec]">
      <strong>Humidity:</strong> ${day.main.humidity}%
    </p>

  </div>
`;

    forecastDiv.innerHTML += card;
  });
}

let forecastData = []; // store current forecast

async function fetchForecastByCoords(lat, lon) {
  const forecastDiv = document.getElementById("forecast");
  const fiveDayforecastDiv = document.getElementById("five-day-forecast");
  const result = document.getElementById("weatherResult");
  result.style.backgroundColor = "#1e40af";
  result.style.color = "white";


  try {
    forecastDiv.innerHTML = `<p class="text-center">Loading forecast...</p>`;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (data.cod != 200) {
      showError(data.message || "City not found");
      hideRightSection();
      return;
    } else {

      const today = new Date().toISOString().split("T")[0];

      const dailyMap = {};

      data.list.forEach(item => {
        const date = item.dt_txt.split(" ")[0];
        const hour = new Date(item.dt_txt).getHours();

        if (date === today) return;

        if (!dailyMap[date]) {
          dailyMap[date] = item;
        } else {
          // pick entry closest to 12 PM
          const prevHour = new Date(dailyMap[date].dt_txt).getHours();

          if (Math.abs(hour - 12) < Math.abs(prevHour - 12)) {
            dailyMap[date] = item;
          }
        }
      });

      // get next 5 days
      forecastData = Object.values(dailyMap).slice(0, 5);
      renderForecast();


    }

  } catch (error) {
    forecastDiv.innerHTML = `<p class="text-red-300">Error loading forecast</p>`;
  }
}

async function fetchWeatherByCoords(lat, lon) {
  const result = document.getElementById("weatherResult");

  try {
    result.innerHTML = `<p>Loading...</p>`;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (data.cod !== 200) {
      showError(data.message || "City not found");
      hideRightSection();
      return;
    } else {

      showLayout(); // ✅ only on success

      const { name, main, weather } = data;
      const icon = weather[0].icon;
      currentTempC = main.temp;
      currentUnit = "C";
      const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');

      result.innerHTML = `
  <div class="flex justify-between items-center mb-2">
    <div class="flex gap-2 items-center">
      <h2 class="text-2xl font-bold">${name}</h2>
      <span class="text-2xl font-bold">(${today})</span>
    </div>

    <!-- ✅ Toggle Button -->
    <button onclick="toggleUnit()"
      class="bg-gray-200 hover:bg-gray-300 text-black px-3 py-1 rounded text-sm">
      °C / °F
    </button>
  </div>

  <div class="flex items-center gap-4 mt-3">
    <img 
      src="https://openweathermap.org/img/wn/${icon}@2x.png" 
      alt="weather icon"
    />
    <div>

  <p id="todayTemp" class="text-sm mt-1">
    Temperature: ${main.temp}°C
  </p>
  <p class="text-sm mt-1">Condition: ${weather[0].description}</p>
  <p class="text-sm mt-1">Humidity: ${main.humidity}%</p>
`;
    }

  } catch (error) {
    showError("Network error. Please try again.");
  }
}

function addToRecent(city) {
  if (!recentCities.includes(city)) {
    recentCities.unshift(city);
  }

  const dropdown = document.getElementById("recentSearches");
  dropdown.innerHTML = '<option value="">Recent Searches</option>';

  recentCities.forEach(city => {
    const option = document.createElement("option");
    option.value = city;
    option.textContent = city;
    dropdown.appendChild(option);
  });
}

function selectRecentCity() {
  const city = document.getElementById("recentSearches").value;

  if (city) {
    displayWeather(city);
    fetchForecast(city); // ✅ ADD THIS
  }
}

const API_KEY = "a1b6f35d59cb0498ec1194cc83ad4bfb";

async function displayWeather(city) {
  const result = document.getElementById("weatherResult");
  const today = new Date().toLocaleDateString('en-GB').replace(/\//g, '-');
  const rightSection = document.querySelector(".right-section");
  const mainContainer = document.getElementById("mainContainer");

  try {
    result.innerHTML = `<p>Loading...</p>`;

    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await res.json();

    if (data.cod != 200) {
      showError(data.message || "City not found");
      hideRightSection();
      return;
    } else {

      const { name, main, weather } = data;
      const icon = weather[0].icon;

      // ✅ NOW correct
      currentTempC = main.temp;
      currentUnit = "C";

      rightSection.style.display = "block";
      mainContainer.classList.remove("justify-center", "items-center");
      mainContainer.classList.add("md:flex-row");

      result.style.backgroundColor = "#1e40af";
      result.style.color = "white";

      result.innerHTML = `
  <div class="flex justify-between items-center mb-2">
    <div class="flex gap-2 items-center">
      <h2 class="text-2xl font-bold">${name}</h2>
      <span class="text-2xl font-bold">(${today})</span>
    </div>
  </div>

  <div class="flex items-center gap-4 mt-3">
    <img 
      src="https://openweathermap.org/img/wn/${icon}@2x.png" 
      alt="weather icon"
    />
    <div>
      <p id="todayTemp" class="text-sm">
        Temperature: ${main.temp}°C
      </p>
      <p class="text-sm">Condition: ${weather[0].description}</p>
      <p class="text-sm">Humidity: ${main.humidity}%</p>
    </div>
  </div>
`;
    }

  } catch (error) {
    showError("Network error. Please try again.");
  }
}