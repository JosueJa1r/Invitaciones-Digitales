// Initialize AOS
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }
    initGlitterCanvas();
});

// Canvas Glitter Animation
function initGlitterCanvas() {
    const canvas = document.getElementById("glitterCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 60;

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 1;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = -(Math.random() * 0.5 + 0.1); // Float upwards
            this.opacity = Math.random();
            this.fadeSpeed = Math.random() * 0.01 + 0.005;
            this.color = `rgba(255, 117, 151, ${this.opacity})`; // Rose gold / Pink glow
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // If goes off top, reset to bottom
            if (this.y < 0) {
                this.y = height;
                this.x = Math.random() * width;
            }

            // Flash effect
            this.opacity += this.fadeSpeed;
            if (this.opacity > 1 || this.opacity < 0.2) {
                this.fadeSpeed = -this.fadeSpeed;
            }
            this.color = `rgba(255, 117, 151, ${Math.max(0.1, Math.min(this.opacity, 0.9))}`;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.shadowBlur = 10;
            ctx.shadowColor = "rgba(255, 117, 151, 0.8)";
            ctx.fill();
            ctx.shadowBlur = 0; // reset
        }
    }

    // Populate particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

// Audio Player
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

if (musicBtn && bgMusic) {
    musicBtn.addEventListener("click", () => {
        if (bgMusic.paused) {
            bgMusic.play().then(() => {
                musicBtn.classList.add("playing");
                musicBtn.querySelector(".music-text").innerText = "Pausar";
            }).catch(err => {
                console.log("Audio playback failed: ", err);
            });
        } else {
            bgMusic.pause();
            musicBtn.classList.remove("playing");
            musicBtn.querySelector(".music-text").innerText = "Escuchar Canción";
        }
    });
}

// Countdown to Dec 5, 2026
const countdownDate = new Date("December 5, 2026 18:00:00").getTime();

const updateCountdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    // Math calculations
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
            countdownBox.innerHTML = "<p style='font-family: Great Vibes, cursive; font-size: 2.2rem; color: #ff7597;'>¡Hoy es mi fiesta de XV Años!</p>";
        }
    }
}, 1000);

// RSVP WhatsApp Link
const rsvpForm = document.getElementById("rsvpForm");
if (rsvpForm) {
    rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const guests = document.getElementById("guests").value;
        const status = document.getElementById("status").value;

        const targetPhone = "521234567890"; // Mock target number

        let rsvpText = "";
        if (status === "si") {
            rsvpText = `¡Hola Valentina! Confirmo mi asistencia a tu fiesta de XV Años. \n\n*Invitado:* ${name}\n*Pases a ocupar:* ${guests} pase(s)\n¡Qué emoción acompañarte!`;
        } else {
            rsvpText = `¡Hola Valentina! Lamento mucho no poder asistir a tus XV Años. Te deseo una noche espectacular. \n\n*Nombre:* ${name}`;
        }

        const encodedText = encodeURIComponent(rsvpText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    });
}
