const apiKey = "46df63cd6ead35f0d1fe61278d3c942a";

async function getWeather() {

    const city = document.getElementById("city").value;

    const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await fetch(url);
    const data = await response.json();

    if(data.cod == 200){

        document.getElementById("weather").innerHTML=`
            <h2>${data.name}</h2>
            <h3>${data.main.temp} °C</h3>
            <p>${data.weather[0].description}</p>
            <p>Humidity: ${data.main.humidity}%</p>
            <p>Wind: ${data.wind.speed} m/s</p>
        `;
    }else{
        document.getElementById("weather").innerHTML =
        "<h3>City not found</h3>";
    }

}