const title = document.getElementById("title")

const text = "Carlos Chagas"
let i = 0

function type(){
    if(i < text.length){
        title.innerHTML += text.charAt(i)
        i++
        setTimeout(type, 120)
    }
}

window.addEventListener("load", type)