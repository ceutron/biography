const btn = document.getElementById("theme-toggle")
btn.innerHTML = document.body.classList.contains("light")
        ? `<i class="fa-solid fa-moon"></i>`
        : `<i class="fa-solid fa-sun"></i>`

btn.addEventListener("click", () => {
    if(document.body.classList.contains("light")){
        document.body.classList.remove("light")
        localStorage.setItem("mode", "dark")
    } else {
        document.body.classList.add("light")
        localStorage.setItem("mode", "light")
    }
    btn.innerHTML = document.body.classList.contains("light")
        ? `<i class="fa-solid fa-moon"></i>`
        : `<i class="fa-solid fa-sun"></i>`
})

function loadMode(){
    const mode = localStorage.getItem("mode")
    if( !mode || mode != "light"){
        document.body.classList.remove("light")
    } else {
        document.body.classList.add("light")
    }
}