# Weather Forecast App

A responsive and interactive Weather Forecast Web Application that allows users to search for city weather, view real-time conditions, and explore a 5-day forecast. It also supports fetching weather data using the user’s current location.

---

# Features

- Search weather by city name  
- Get weather using current location  
- Toggle temperature (°C / °F)  
- 5-day weather forecast  
- Recent searches dropdown  
- Error handling UI  
- Fully responsive design  

---

# Tech Stack

- HTML5  
- Tailwind CSS  
- Custom CSS (Media Queries)  
- JavaScript (Vanilla JS)  
- OpenWeatherMap API  

---

# Project Structure
weather-forecast/
│
├── assets/
│ └── favicon.png
├── index.html
├── script.js
├── tailwind.config.js
├── src/
│ └── input.css
│ └── output.css
└── README.md

# Tech Stack

| Technology        | Usage                          |
|------------------|--------------------------------|
| HTML5            | Structure                      |
| Tailwind CSS     | UI Styling                     |
| Custom CSS       | Responsiveness (Media Queries) |
| JavaScript       | Logic & API Handling           |
| OpenWeatherMap API | Weather Data Source         |

---

# How It Works

## 1. Search City
- User enters city name  
- Calls OpenWeatherMap API  
- Displays:
  - Temperature  
  - Weather condition  
  - Humidity  
  - Weather icon  
<img width="1917" height="873" alt="image" src="https://github.com/user-attachments/assets/dd3498df-a25d-450f-bd7d-e14b879e9344" />
<img width="1895" height="867" alt="image" src="https://github.com/user-attachments/assets/8fc0e989-0b5b-4745-b695-e10fd0194767" />


---

## 2. Current Location
- Uses Geolocation API  
- Fetches:
  - Latitude & Longitude  
  - Weather + Forecast based on coordinates
<img width="1903" height="867" alt="image" src="https://github.com/user-attachments/assets/bda439b9-4873-48cb-8c05-27224e38219c" />


---

## 3. 5-Day Forecast Logic
- API returns data in **3-hour intervals**  
- App filters:
  - One entry per day  
  - Closest to **12:00 PM**  
- Displays next **5 days forecast**
<img width="1898" height="875" alt="image" src="https://github.com/user-attachments/assets/37f39564-b266-4cbe-8140-bade8725343f" />

---

## 4. Temperature Toggle
- Stores original temperature in Celsius  
- Converts dynamically:
  - °C → °F  
  - °F → °C  
- Updates UI instantly  
---

## 5. Recent Searches
- Stores searched cities in memory  
- Displays in dropdown  
- Allows quick re-selection
  <img width="400" height="400" alt="image" src="https://github.com/user-attachments/assets/56ede26b-5d49-4c3c-af02-9968965443f4" />
  
---

# API Setup

1. Go to: https://openweathermap.org/api  
2. Generated API key  
3. Updated in `script.js`:
---

# Run Locally

1. Install the **Live Server** extension in VS Code  
2. Right-click on `index.html`  
3. Click **"Open with Live Server"**

# Feature Enhancements

- Add **Dark Mode / Light Mode toggle**
- Implement **glassmorphism or modern UI design**
- Add smooth **animations and transitions**
- Improve loading states with **skeleton loaders**

---
