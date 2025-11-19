const apiKey = "7634fe91269bfc794f384da2b65037c2"; 

async function getWeather() {
    const city = document.getElementById("cityInput").value.trim();
    if (!city) {
        alert("Please enter a city name.");
        return;
    }

    try {
        // Fetch current weather
        const currentURL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(currentURL);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        // Display current weather
        document.getElementById("weatherResult").innerHTML = `
            <h2>${data.name}</h2>
            <p>Temperature: ${data.main.temp}°C</p>
            <p>Weather: ${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind Speed: ${data.wind.speed} m/s</p>
        `;

        // Fetch forecast
        getForecast(city);

    } catch (error) {
        console.error("Full Error:", error);
        alert("Error fetching weather data");
    }
}

async function getForecast(city) {
    try {
        const forecastURL = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
        const response = await fetch(forecastURL);
        const forecastData = await response.json();

        const container = document.getElementById("forecastContainer");
        container.innerHTML = ""; // clear before adding new

        // Filter 1 reading per day at 12:00 PM
        const daily = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));

        daily.forEach(day => {
            const date = new Date(day.dt_txt).toDateString();
            container.innerHTML += `
                <div class="forecast-card">
                    <h4>${date}</h4>
                    <p>${day.weather[0].description}</p>
                    <p>Temp: ${day.main.temp}°C</p>
                    <p>Humidity: ${day.main.humidity}%</p>
                </div>
            `;
        });

    } catch (error) {
        console.error("Forecast Error:", error);
    }
}
