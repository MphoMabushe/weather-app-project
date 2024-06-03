 
 function updateWeather(response) {
    let temperatureElement = document.querySelector("#temperature");
    let temperature =response.data.temperature.current ;
    temperatureElement.innerHTML = Math.round(temperature);
    let cityElement = document.querySelector("#city");
    cityElement.innerHTML =response.data.city ;
    let descriptionElement =document.querySelector("#weather-type");
    descriptionElement.innerHTML =response.data.condition.description ;
    let humidityElement = document.querySelector("#humidity");
    humidityElement.innerHTML =`${response.data.temperature.humidity}%`;
    let speedElement = document.querySelector("#speed");
    speedElement.innerHTML =`${response.data.wind.speed}km/h`;
    let timeElement = document.querySelector("#time");
    let date = new Date(response.data.time * 1000);
    timeElement.innerHTML =formatDate(date);
    let emojiElement =document.querySelector("#emoji");
     emojiElement.innerHTML =`<img src="${response.data.condition.icon_url}" class="temperature-emoji"/> `;
   
 }
 function formatDate(date) {
   let minutes = date.getMinutes();
   let hours = date.getHours();
   let days =["Sunday","Monday","Tuesaday","Wednesday","Thursday","Friday","Saturday"];
 let day= days[date.getDay()];
 if(minutes<10){
   minutes = `0${minutes}`;
 }
 return `${day} ${hours}:${minutes}`;
 
 }
 function searchCity(city) {
    let apiKey = "31o84e907eeba386aabt3500e710ff10";
    let apiUrl = `https://api.shecodes.io/weather/v1/current?query=${city}&key=${apiKey}&units=metric`;
    axios.get(apiUrl).then(updateWeather);
 }
 function buttonSearchSubmit(event) {
    event.preventDefault();
    let searchInput = document.querySelector("#search-box");
    searchCity(searchInput.value);
}
let searchFormElement = document.querySelector("#search-form");
searchFormElement.addEventListener("submit",buttonSearchSubmit);

function displayForecast() {
let forecastElement =document.querySelector("#forecast");
let days =["Tues","Wed","Thur","Fri","Sat","Sun"]
let forecastHtml="";
days.forEach(function (day) {
  forecastHtml= forecastHtml+
`<div class="weather-forecast">
<div class="row">
    <div class="col-2">
        <div class="weather-forecast-date">
            ${day}
        </div>
        <div class="weather-forecast-icon">
        <img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAALEgAACxIB0t1+/AAAAQBJREFUaN7t2csNwyAMBmBGYYSMwhgdgxEYjRW6ARu4HNyqB0CKednElf5b2/hLSALGAICRHKMABSjgUMDdD7xfLifkxByoJOJ33O3/nwHIhVgsKDWKriXhb+0WQD6wJxZegvhlADzrcUDhpeFlpwLyAa5BZ711Na4pgAXFNxFdABw2K4r/R9iRgLiw+N89MQSATxvYFN8F2DB0qkOJCggbi/8m9AASA0AiAXBuA0ziKIDACBAogMgIECkAYBUFKEABzwOIf4yKf5HJnkqIn8wxmk775y5oxC8pj1jUH9FWEd/YOqK1eERz94j2euFqUCF7NzjYbzHpLqUCFKCAJfkAq7RimK7qUtAAAAAASUVORK5CYII=" alt="" width="42">
        </div>
        <div class="weather-forecast-temperature">
        <span class="maximum-temperature"></span>18° <span class="minimum-temperature">12°</span>
        </div>
    </div>
</div>
</div>`;});
forecastElement.innerHTML =forecastHtml;
}
displayForecast();
searchCity("Paris");
