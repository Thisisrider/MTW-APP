let movieAPI = "https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc&api_key=04c35731a5ee918f014970082a0088b1&page=1"
let imagePath = "https://image.tmdb.org/t/p/w1280"
let searchAPI = "https://api.themoviedb.org/3/search/movie?&api_key=04c35731a5ee918f014970082a0088b1&query="
let row = document.querySelector(".row")
let input = document.querySelector(".input_box input")
let p = document.querySelector(".main>p")

input.addEventListener(
    "keyup",
    (e) => {
        let inpValue = e.target.value
        if (inpValue == "") {
            fetchData(movieAPI)
        } else {
            fetchData(searchAPI + inpValue)
        }
    }
)

async function fetchData(API) {
    let response = await fetch(API)
    let json = await response.json()
    let result = json.results
    console.log(result)
    movie(result)
}

fetchData(movieAPI)

function movie(datas) {
    row.innerHTML = ""
    if (datas.length > 0) {
        for (let data of datas) {
            console.log(data)
            let card = document.createElement("div")
            card.classList.add("card")
            card.innerHTML = `<img src=${imagePath + data.poster_path} alt="image" >
                    <div class="overview">
                        <div class="heading-row">
                            <div class="title">${data.title}</div>
                            <div class="rating">${data.vote_average}</div>
                        </div>
                        <p>${data.overview}</p>
                    </div>`
            row.append(card)
        }
    } else {
        p.style.display = "block"
        p.innerHTML = `No search found for the movie name <span>${input.value}<span/>`
    }

}
