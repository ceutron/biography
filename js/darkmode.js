const btn = document.getElementById("theme-toggle")

btn.addEventListener("click", () => {
    document.body.classList.toggle("light")

    if(document.body.classList.contains("light")){
        document.documentElement.style.setProperty("--bg", "#f1f5f9")
        document.documentElement.style.setProperty("--text", "#0f172a")
        document.documentElement.style.setProperty("--card", "#e2e8f0")
    } else {
        document.documentElement.style.setProperty("--bg", "#0f172a")
        document.documentElement.style.setProperty("--text", "#e2e8f0")
        document.documentElement.style.setProperty("--card", "#1e293b")
    }
})