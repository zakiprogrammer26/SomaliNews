const toggle = document.getElementById("menu-toggle");
const nav = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
}); 
const newsData = [
    {
        title: "War Cusub 1",
        desc: "Faahfaahin kooban...",
        img: "https://via.placeholder.com/300x200"
    },
    {
        title: "War Cusub 2",
        desc: "Faahfaahin kale...",
        img: "https://via.placeholder.com/300x200"
    }
];

const container = document.querySelector(".news-container");

newsData.forEach(news => {
    const card = `
        <div class="news-card">
            <img src="${news.img}">
            <h3>${news.title}</h3>
            <p>${news.desc}</p>
        </div>
    `;
    container.innerHTML += card;
});
const form = document.querySelector("form");

form.addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Fariintaada waa la diray! Mahadsanid.");
});
// Active link highlight
const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {
    if (link.href === window.location.href) {
        link.style.color = "#ffcc00";
    }
});
const elements = document.querySelectorAll(".hidden");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});
