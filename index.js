require('dotenv').config();
const axios = require('axios');

const city = process.argv[2];
// CLI Weather App - Feature Branch Update

if (!city) {
  console.log("❌ Please provide a city name");
  process.exit(1);
}

const API_KEY = process.env.API_KEY;
const getWeather = async () => {
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await axios.get(url);

    const temp = response.data.main.temp;
    const desc = response.data.weather[0].description;

    console.log(`🌤 Weather in ${city}: ${temp}°C, ${desc}`);
  } catch (error) {
  console.log(error.response?.data);
  }
};

getWeather();