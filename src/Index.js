 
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
searchCity("Paris");