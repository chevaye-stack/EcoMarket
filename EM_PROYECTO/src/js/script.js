/* ============================================================
   ANIMACIÓN DE SCROLL — blur + scale (activa al entrar en pantalla)
   ============================================================ */
const elementos = document.querySelectorAll(".animacion");

const observador = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("activo");
        }
    });
}, { threshold: 0.12 });

elementos.forEach(el => observador.observe(el));

/* ============================================================
   CARRITO — AGREGAR / QUITAR PRODUCTOS
   ============================================================ */
const productos     = document.querySelectorAll(".producto");
const contadorHtml  = document.getElementById("contador-carrito");

let total = 0;

function actualizarContador() {
    if (contadorHtml) contadorHtml.textContent = total;
}

productos.forEach(prod => {
    const btnAgregar    = prod.querySelector(".agregar-carrito");
    const panel         = prod.querySelector(".contador-cantidad");
    const btnRestar     = prod.querySelector(".restar");
    const btnSumar      = prod.querySelector(".sumar");
    const cantidadHtml  = prod.querySelector(".cantidad");

    if (!btnAgregar) return;

    let cantidad = 0;

    btnAgregar.addEventListener("click", () => {
        panel.classList.remove("oculto");
        cantidad = 1;
        cantidadHtml.textContent = cantidad;
        total++;
        actualizarContador();
        btnAgregar.disabled = true;
    });

    btnSumar.addEventListener("click", () => {
        cantidad++;
        cantidadHtml.textContent = cantidad;
        total++;
        actualizarContador();
    });

    btnRestar.addEventListener("click", () => {
        if (cantidad > 1) {
            cantidad--;
            cantidadHtml.textContent = cantidad;
            total--;
            actualizarContador();
        } else if (cantidad === 1) {
            cantidad = 0;
            cantidadHtml.textContent = cantidad;
            total--;
            actualizarContador();
            panel.classList.add("oculto");
            btnAgregar.disabled = false;
        }
    });
});

/* ============================================================
   FORMULARIO DE CONTACTO — validación básica
   ============================================================ */
const formulario = document.getElementById("formulario-contacto");

if (formulario) {
    formulario.addEventListener("submit", (e) => {
        e.preventDefault();
        const nombre  = document.getElementById("nombre")?.value.trim();
        const correo  = document.getElementById("correo")?.value.trim();
        const mensaje = document.getElementById("mensaje")?.value.trim();

        if (!nombre || !correo || !mensaje) {
            alert("Por favor, completa todos los campos antes de enviar.");
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(correo)) {
            alert("Por favor, ingresa un correo electrónico válido.");
            return;
        }

        alert(`¡Gracias, ${nombre}! Tu mensaje fue enviado con éxito. Te responderemos pronto.`);
        formulario.reset();
    });
}
