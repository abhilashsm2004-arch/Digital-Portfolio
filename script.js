// Simple welcome message
window.onload = function () {
    console.log("Welcome to Abhilash's Portfolio");
};
const toggleBtn = document.getElementById("themeToggle");

const elements = document.querySelectorAll(".fade-up");

window.addEventListener("scroll", () => {
    elements.forEach(el => {
        const position = el.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;

        if (position < screenHeight - 100) {
            el.classList.add("show");
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.getElementById("themeToggle");

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");

        if (document.body.classList.contains("light-mode")) {
            toggleBtn.textContent = "☀️";
        } else {
            toggleBtn.textContent = "🌙";
        }
    });
});

let send = document.getElementById("contactForm");

send.addEventListener("submit", (dets) => {
    dets.preventDefault(); // stops page refresh
    alert("Message sent successfully");

    send.reset();
});
