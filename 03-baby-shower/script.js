// Initialize AOS
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }
    initBubbleCanvas();
});

// Canvas Floating Bubbles
function initBubbleCanvas() {
    const canvas = document.getElementById("bubbleCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener("resize", () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const bubbles = [];
    const bubbleCount = 35;
    const colors = [
        "rgba(123, 181, 227, 0.25)", // Soft Blue
        "rgba(252, 227, 138, 0.25)", // Soft Yellow
        "rgba(168, 230, 207, 0.25)"  // Soft Mint
    ];

    class Bubble {
        constructor() {
            this.x = Math.random() * width;
            this.y = height + Math.random() * 100;
            this.size = Math.random() * 12 + 6;
            this.speedX = Math.random() * 0.3 - 0.15;
            this.speedY = -(Math.random() * 0.6 + 0.2); // Slow upward float
            this.color = colors[Math.floor(Math.random() * colors.length)];
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // Reset when going above top
            if (this.y < -30) {
                this.y = height + Math.random() * 50;
                this.x = Math.random() * width;
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.strokeStyle = "rgba(255, 255, 255, 0.4)";
            ctx.lineWidth = 1;
            ctx.fill();
            ctx.stroke();
        }
    }

    for (let i = 0; i < bubbleCount; i++) {
        bubbles.push(new Bubble());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        bubbles.forEach(b => {
            b.update();
            b.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();
}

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
            rsvpText = `¡Hola! Confirmo mi asistencia al Baby Shower de Mateo. \n\n*Invitado:* ${name}\n*Lugares:* ${guests} persona(s)\n¡Esperamos ver a Mateo muy pronto!`;
        } else {
            rsvpText = `¡Hola! Lamento mucho no poder asistir al Baby Shower de Mateo. ¡Les mandamos un fuerte abrazo y nuestros mejores deseos! \n\n*Nombre:* ${name}`;
        }

        const encodedText = encodeURIComponent(rsvpText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    });
}
