// Initialize AOS
document.addEventListener("DOMContentLoaded", () => {
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 1000,
            once: true
        });
    }
});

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
            rsvpText = `¡Hola! Confirmo mi asistencia al Bautizo de Santiago. \n\n*Nombre:* ${name}\n*Pases a ocupar:* ${guests} pase(s)\n¡Nos alegra mucho acompañarlos!`;
        } else {
            rsvpText = `¡Hola! Lamentablemente no podré asistir al Bautizo de Santiago. Les deseamos un hermoso día de bendiciones. \n\n*Nombre:* ${name}`;
        }

        const encodedText = encodeURIComponent(rsvpText);
        const whatsappUrl = `https://wa.me/${targetPhone}?text=${encodedText}`;

        window.open(whatsappUrl, "_blank");
    });
}
