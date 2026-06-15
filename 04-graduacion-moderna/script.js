// Initialize AOS
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }
});

// Countdown to Dec 11, 2026
const countdownDate = new Date("December 11, 2026 10:00:00").getTime();

const updateCountdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    // Time calculations
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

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

    if (distance < 0) {
        clearInterval(updateCountdown);
        const countdownBox = document.getElementById("countdown");
        if (countdownBox) {
            countdownBox.innerHTML = "<p style='font-family: Cinzel, serif; font-size: 1.8rem; color: #d4af37;'>¡Felicidades Graduados!</p>";
        }
    }
}, 1000);

// RSVP WhatsApp
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const guests = document.getElementById("guests").value;
        const status = document.getElementById("status").value;

        const targetPhone = "521234567890"; // Mock

        let rsvpText = "";
        if (status === "si") {
            rsvpText = `¡Hola! Confirmo mi asistencia a la Graduación de Sofía Pérez. \n\n*Invitado:* ${name}\n*Pases requeridos:* ${guests} pase(s)\n¡Es un honor celebrar este logro juntos!`;
        } else {
            rsvpText = `¡Hola! Lamento no poder asistir a la Graduación de Sofía Pérez. Te deseo el mayor de los éxitos en tu carrera profesional. \n\n*Nombre:* ${name}`;
        }

        const encodedText = encodeURIComponent(rsvpText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    });
}
