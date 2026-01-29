let textarea = document.querySelector(".card textarea")
let result = document.querySelector(".result")
let resultPlaceholder = document.querySelector(".placeholder")
let swapBtn = document.querySelector("#swap_btn");
let card = document.querySelectorAll(".card")
let apiPath = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q="

textarea.addEventListener(
    "keyup",
    (event) => {
        let text = event.target.value
        fetchData(text)
        if (text == "") {
            resultPlaceholder.style.display = "flex"
        } else {
            resultPlaceholder.style.display = "none"
        }
    }
)

async function fetchData(text) {
    const API = `${apiPath + text}`
    const response = await fetch(API)
    const data = await response?.json()
    let allData = data[0].map(
        (d, i) => {
            return d[0]
        }
    )
    result.innerHTML = allData
}

swapBtn.addEventListener(
    "click",
    (e) => {
        result.innerHTML = ""
        textarea.value = ""
        if (apiPath == "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q=") {
            apiPath = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=hi&tl=en&dt=t&q="
            card[0].firstElementChild.innerHTML = "Hindi"
            card[1].firstElementChild.innerHTML = "English"
            resultPlaceholder.style.display = "flex"

        } else if (apiPath == "https://translate.googleapis.com/translate_a/single?client=gtx&sl=hi&tl=en&dt=t&q=") {
            apiPath = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=hi&dt=t&q="
            card[0].firstElementChild.innerHTML = "English"
            card[1].firstElementChild.innerHTML = "Hindi"
            resultPlaceholder.style.display = "flex"
        }
    }
)