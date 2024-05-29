function updateWeather(response) {
    let temperatureElement=document.querySelector("#temperature");
    let temperature=response.data.temperature.current;
    temperatureElement.innerHTML=Math.round(temperature);
    let cityElement=document.querySelector("#city")
    cityElement.innerHTML=response.data.city;
}

function searchCity(city) {
    let apiKey = "31o84e907eeba386aabt3500e710ff10";
    let apiUrl = ` https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metrics `;
    axios.get(apiUrl).then(updateWeather);
}

function citySearchSubmit(event) {
 event.preventDefault();
 let searchInput= document.querySelector("#search-box");
}
let searchFormElement= document.querySelector("#search-form");
searchFormElement.addEventListener("submit",citySearchSubmit);