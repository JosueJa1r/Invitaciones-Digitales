// Initialize AOS (Animate On Scroll)
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true,
            easing: 'ease-out-quad'
        });
    }
});

// Audio Player Toggler
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.classList.add("playing");
                musicBtn.querySelector(".music-text").innerText = "Pausar";
            }).catch(err => {
                console.log("Error al reproducir audio: ", err);
            });
        } else {
            bgMusic.pause();
            musicBtn.classList.remove("playing");
            musicBtn.querySelector(".music-text").innerText = "Música";
        }
    });
}

// Countdown Timer
const countdownDate = new Date("October 17, 2026 16:00:00").getTime();

const updateCountdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Output results
    const dElem = document.getElementById("days");
    const hElem = document.getElementById("hours");
    const mElem = document.getElementById("minutes");
    const sElem = document.getElementById("seconds");

    if (dElem && hElem && mElem && sElem) {
        dElem.innerText = days < 10 ? "0" + days : days;
        hElem.innerText = hours < 10 ? "0" + hours : hours;
        mElem.innerText = minutes < 10 ? "0" + minutes : minutes;
        sElem.innerText = seconds < 10 ? "0" + seconds : seconds;
    }

    // If countdown is finished
    if (distance < 0) {
        clearInterval(updateCountdown);
        const countdownBox = document.getElementById("countdown");
        if (countdownBox) {
            countdownBox.innerHTML = "<p style='font-family: Cormorant Garamond, serif; font-size: 1.8rem; color:#cfa659;'>¡Llegó el día tan esperado!</p>";
        }
    }
}, 1000);

// RSVP WhatsApp Handler
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const guests = document.getElementById("guests").value;
        const status = document.getElementById("status").value;
        const message = document.getElementById("message").value.trim();

        // Target phone number (mock - can be replaced by the client)
        const targetPhone = "521234567890"; // Using standard Mexican country code (52) + 10 digits as a mock

        // Text formatting
        let rsvpText = "";
        if (status === "si") {
            rsvpText = `¡Hola! Confirmo mi asistencia a la Boda de Sofía & Alejandro. \n\n*Nombre:* ${name}\n*Acompañantes:* ${guests === "0" ? "Ninguno (Solo yo)" : guests}\n`;
        } else {
            rsvpText = `¡Hola! Lamento informar que no podré asistir a la Boda de Sofía & Alejandro. \n\n*Nombre:* ${name}\n`;
        }

        if (message) {
            rsvpText += `*Mensaje:* "${message}"`;
        }

        // WhatsApp API Redirect
        const encodedText = encodeURIComponent(rsvpText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    });
}
