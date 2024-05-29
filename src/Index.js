
function citySearchSubmit(event) {
    event.preventDefault();
    let searchInputElement = document.querySelector("#search-box");
    let cityInputElement= document.querySelector("#city-input");
    cityInputElement.innerHTML=searchInputElement.value;
}
let searchFormElement=document.querySelector("#search-platform");
searchFormElement.addEventListener("submit", citySearchSubmit);