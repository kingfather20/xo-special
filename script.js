
// Seleccionar los elementos de la página

const regalo = document.getElementById("regalo");
const inicio = document.getElementById("inicio");
const sorpresa = document.getElementById("sorpresa");
const repetir = document.getElementById("repetir");
const particles = document.getElementById("particles");

let lluvia = null;

// Abrir la caja de regalo

regalo.addEventListener("click", () => {

    regalo.disabled = true;
    regalo.classList.add("abriendo");

    setTimeout(() => {

        regalo.classList.remove("abriendo");
        regalo.classList.add("abierta");

    }, 1000);

    setTimeout(() => {

        inicio.hidden = true;
        sorpresa.hidden = false;

        lanzarCorazon();

        lluvia = setInterval(crearParticula, 150);

    }, 1900);

});

// Crear corazones rosas y confeti

function crearParticula() {

    const particula = document.createElement("span");

    const simbolos = ["🩷", "💗", "💕", "✨", "🎉"];

    particula.className = "particula";

    particula.textContent =
        simbolos[Math.floor(Math.random() * simbolos.length)];

    particula.style.left = Math.random() * 100 + "%";

    particula.style.fontSize =
        (12 + Math.random() * 25) + "px";

    particles.appendChild(particula);

    setTimeout(() => particula.remove(), 5000);

}

// Lanzar un corazón rosa hacia la pantalla

function lanzarCorazon() {

    const corazon = document.createElement("div");

    corazon.textContent = "🩷";

    corazon.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        font-size: 80px;
        z-index: 999;
        pointer-events: none;
    `;

    document.body.appendChild(corazon);

    corazon.animate([
        {
            transform: "translate(-50%, 50%) scale(0.1)",
            opacity: 0
        },
        {
            transform: "translate(-50%, -50%) scale(1)",
            opacity: 1
        },
        {
            transform: "translate(-50%, -50%) scale(5)",
            opacity: 0
        }
    ], {
        duration: 1800,
        easing: "ease-out"
    }).onfinish = () => corazon.remove();

}

// Volver a abrir el regalo

repetir.addEventListener("click", () => {

    clearInterval(lluvia);

    particles.innerHTML = "";

    sorpresa.hidden = true;
    inicio.hidden = false;

    regalo.classList.remove("abierta", "abriendo");

    regalo.disabled = false;

});
