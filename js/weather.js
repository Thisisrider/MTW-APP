let API = "https://api.openweathermap.org/data/2.5/weather?q=pune&appid=9e1ac06a6f72dc48dc80d70b4f040583&units=metric"

let form = document.querySelector("#form")
let resultBox = document.querySelector(".result-box")

form.addEventListener(
    "submit",
    async (event) => {
        event.preventDefault()
        let city = event.target.city.value
        if (city == "") {
            resultBox.style.display = "block"
            resultBox.innerHTML = `
                <div class="info city-name-box">
                    <h1>Enter city name</h1>
                    </div >
                `
            return
        }
        let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=9e1ac06a6f72dc48dc80d70b4f040583&units=metric`)
        let data = await response.json()
        if (data.cod == "400" || data.cod == "404") {
            resultBox.style.display = "block"
            resultBox.innerHTML = `
                <div class="info city-name-box">
                    <h1>${city + " " + data.message}</h1>
                    </div >
                `
        } else {
            resultBox.style.display = "block"
            resultBox.innerHTML = `
                <div class="info city-name-box">
                    <h1>${data.name}</h1>
                    <mark>
                        <h2>${data.sys.country}</h2>
                    </mark>
                </div>
                <div class="info temperature">
                    <h2>Temp.</h2>
                    <h1>${data.main.temp}<span> &deg;C</span></h1>
                </div>
                <div class="info icon">
                    <img src="https://openweathermap.org/img/w/${data.weather[0].icon}.png" alt="">
                </div>
                <div class="info forcast">
                    <p>${data.weather[0].description}</p>
                </div>
        `
        }
        if (data.main.temp >= 35) {
            resultBox.children[1].children[1].style.color = "red"
        } else if (data.main.temp <= 10) {
            resultBox.children[1].children[1].style.color = "blue"
        } else {
            resultBox.children[1].children[1].style.color = "inherit"
        }

    }
)
