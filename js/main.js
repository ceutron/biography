const skillSection = document.querySelector("#skills")
const bars = document.querySelectorAll(".progress")

const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            bars.forEach(bar => {
                bar.style.width = bar.dataset.width + "%"
            })
        } else {
            bars.forEach((bar) => {
                bar.style.width = "0%"
            })
        }
    })
}, {
    threshold: 0.3
})

skillObserver.observe(skillSection)


const timeline = document.querySelector("#timeline")
const line = document.querySelector(".line")
const items = document.querySelectorAll(".item")

const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            animateTimeline()
        } else {
            line.style.height = "0%"    
        }
    })
}, {
    threshold: 0.3
})

timelineObserver.observe(timeline)

function animateTimeline(){
    let progress = 0

    const interval = setInterval(() => {
        progress += 5

        if(progress <= 80) line.style.height = progress + "%"

        if(progress >= 100){
            clearInterval(interval)
        }
    }, 30)

    items.forEach((item, index) => {
        setTimeout(() => {
            item.classList.add("active")
        }, index * 300)
    })
}


const modal = document.getElementById("modal")
// const closeBtn = document.getElementById("close")

const modalTitle = document.getElementById("modal-title")
const modalDesc = document.getElementById("modal-desc")
const modalTech = document.getElementById("modal-tech")

const cards = document.querySelectorAll(".project-card")

cards.forEach(card => {
    card.addEventListener("click", () => {

        modalTitle.textContent = card.dataset.title
        modalDesc.textContent = card.dataset.desc
        modalTech.textContent = "Tecnologias: " + card.dataset.tech

        modal.style.display = "flex"
    })
})

// closeBtn.addEventListener("click", () => {
//     modal.style.display = "none"
// })

window.addEventListener("click", (e) => {
    if(e.target === modal){
        modal.style.display = "none"
    }
})

const form = document.getElementById("contact-form")

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const message = document.getElementById("message").value

    const subject = `Contacto de ${name}`
    const body = `
Nome: ${name}
Email: ${email}

Mensagem:
${message}
    `
    if(name && email && message){
        const mailtoLink = `mailto:carloschagac555@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

        window.location.href = mailtoLink
    }
})

document.querySelector(".footer-bottom p").innerHTML =
`© ${new Date().getFullYear()} Carlos Chagas Bastos Santos. Todos os direitos reservados.`