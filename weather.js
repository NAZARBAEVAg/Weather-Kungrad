console.log("duris")
async function getWeather() {
  const data = await fetch("https://api.open-meteo.com/v1/forecast?latitude=43.06&longitude=58.85&current=temperature_2m,relative_humidity_2m,wind_speed_10m")
  const res = await data.json();
const weath=document.getElementById("weath")
weath.innerHTML +=
    `<div class="wea">
        <h1>Weather:${res.current.temperature_2m}°C</h1>
        <p>Humidity:${res.current.relative_humidity_2m}%</p>
        <p>Wind speed:${res.current.wind_speed_10m}m/s</p>
    </div>`
}

getWeather()