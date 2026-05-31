const btn = document.getElementById("theme-toggle")
btn.innerHTML = document.body.classList.contains("light")
        ? `<i class="fa-solid fa-moon"></i>`
        : `<i class="fa-solid fa-sun"></i>`

btn.addEventListener("click", () => {
    if(document.body.classList.contains("light")){
        document.body.classList.remove("light")
    } else {
        document.body.classList.add("light")
    }
    btn.innerHTML = document.body.classList.contains("light")
        ? `<i class="fa-solid fa-moon"></i>`
        : `<i class="fa-solid fa-sun"></i>`
})