const TARIFAS = {
    buffetPorPersona: 50,
    mesaRedonda: 40,
    mesaLarga: 50,
    pistaMetroLineal: 50,
    grassAlquilerM2: 5,
    salitaLoungeJuego: 250,
    recargoFueraSantaAnita: 200,
    telefonoWhatsApp: "51940240759" // <-- Pon aquí tu número con 51 adelante
};

let resumenTextoWhatsApp = "";
const contenedor = document.querySelector(".contenedor");

function calcularCotizacion() {
    const nombreCliente = document.getElementById("cliente-nombre").value.trim() || "No especificado";
    const fechaEvento = document.getElementById("cliente-fecha").value || "Por definir";
    const selectDistrito = document.getElementById("distrito");
    const distritoValor = selectDistrito.value;
    const distritoNombre = selectDistrito.options[selectDistrito.selectedIndex].text;

    const invitados = Math.max(0, Number(document.getElementById("invitados").value) || 0);
    const checkBuffet = document.getElementById("incluir-buffet");
    const totalBuffet = checkBuffet.checked ? (invitados * TARIFAS.buffetPorPersona) : 0;

    const selectToldo = document.getElementById("tipo-toldo");
    const tipoToldo = selectToldo.value;
    const opcionToldo = selectToldo.options[selectToldo.selectedIndex];
    const bloqueMedidas = document.getElementById("bloque-medidas-toldo");
    const alertaToldo = document.getElementById("alerta-toldo");
    const infoM2 = document.getElementById("info-m2-toldo");

    let totalToldo = 0;
    let textoToldoWA = "Sin toldo";

    if (tipoToldo === "ninguno") {
        bloqueMedidas.style.display = "none";
        alertaToldo.style.display = "none";
    } else {
        bloqueMedidas.style.display = "block";
        const ancho = Math.max(1, Number(document.getElementById("toldo-ancho").value) || 0);
        const largo = Math.max(1, Number(document.getElementById("toldo-largo").value) || 0);
        const areaM2 = ancho * largo;

        let tarifaM2 = 12;
        let areaMinima = 50;
        let mensajeMinimo = "";

        if (tipoToldo === "basico") {
            tarifaM2 = 11;
            areaMinima = 20;
            if (areaM2 < areaMinima) {
                mensajeMinimo = "😊 ¡Hola! La medida mínima para el Toldo Básico es de 20 m² (por ejemplo 4x5m). Hemos ajustado el cálculo al mínimo requerido.";
            }
        } else if (tipoToldo === "estelar") {
            areaMinima = 150;
            if (areaM2 < 150) {
                mensajeMinimo = "✨ ¡Hola! La medida mínima para el Toldo Estelar es de 10x15 metros (150 m²). Hemos calculado el costo en base a esa medida mínima.";
            }
            const areaEfectivaEstelar = Math.max(areaM2, 150);
            if (areaEfectivaEstelar <= 250) {
                tarifaM2 = 14;
            } else if (areaEfectivaEstelar < 500) {
                tarifaM2 = 12;
            } else {
                tarifaM2 = 11;
            }
        } else if (tipoToldo === "cinco-estrellas") {
            tarifaM2 = 14;
            areaMinima = 50;
            if (areaM2 < areaMinima) {
                mensajeMinimo = "⭐ ¡Hola! La medida mínima para este toldo es de 5x10 metros (50 m²). Hemos calculado el costo en base al mínimo.";
            }
        } else {
            tarifaM2 = 12;
            areaMinima = 50;
            if (areaM2 < areaMinima) {
                mensajeMinimo = "⭐ ¡Hola! La medida mínima para este toldo es de 5x10 metros (50 m²). Hemos calculado el costo en base al mínimo.";
            }
        }

        const areaCobrada = Math.max(areaM2, areaMinima);
        totalToldo = areaCobrada * tarifaM2;

        infoM2.textContent = `Área calculada: ${ancho}m x ${largo}m = ${areaM2} m² (S/ ${tarifaM2} por m²)`;

        if (mensajeMinimo !== "") {
            alertaToldo.textContent = mensajeMinimo;
            alertaToldo.style.display = "block";
        } else {
            alertaToldo.style.display = "none";
        }

        textoToldoWA = `${opcionToldo.text} (${ancho}x${largo}m = ${areaCobrada}m² a S/ ${tarifaM2}/m²)`;
    }

    const selectSillas = document.getElementById("sillas");
    const precioSilla = Number(selectSillas.value);
    const opcionSilla = selectSillas.options[selectSillas.selectedIndex];
    const totalSillas = invitados * precioSilla;

    const inputMesasRedondas = document.getElementById("mesas-redondas");
    const cantMesasRedondas = Math.max(0, Number(inputMesasRedondas.value) || 0);

    const inputMesasLargas = document.getElementById("mesas-largas");
    const cantMesasLargas = Math.max(0, Number(inputMesasLargas.value) || 0);

    const totalMesas = (cantMesasRedondas * TARIFAS.mesaRedonda) + (cantMesasLargas * TARIFAS.mesaLarga);

    const inputPista = document.getElementById("pista-lineal");
    const metrosPista = Math.max(0, Number(inputPista.value) || 0);
    const totalPista = metrosPista * TARIFAS.pistaMetroLineal;

    const inputGrass = document.getElementById("grass-m2");
    const cantGrassM2 = Math.max(0, Number(inputGrass.value) || 0);
    const totalGrass = cantGrassM2 * TARIFAS.grassAlquilerM2;

    const inputSalitas = document.getElementById("salitas-lounge");
    const cantSalitas = Math.max(0, Number(inputSalitas.value) || 0);
    const totalSalitas = cantSalitas * TARIFAS.salitaLoungeJuego;

    const checksExtras = document.querySelectorAll(".extra-check:checked");
    let totalExtras = 0;
    const nombresExtras = [];
    checksExtras.forEach(chk => {
        totalExtras += Number(chk.value);
        nombresExtras.push(chk.dataset.nombre);
    });

    const recargoMovilidad = (distritoValor !== "santa-anita") ? TARIFAS.recargoFueraSantaAnita : 0;

    const granTotal = totalBuffet + totalToldo + totalSillas + totalMesas + totalPista + totalGrass + totalSalitas + totalExtras + recargoMovilidad;

    let htmlDetalle = "";
    if (totalToldo > 0) htmlDetalle += `• Toldo (${opcionToldo.text}): <strong>S/ ${totalToldo.toLocaleString("es-PE")}</strong><br>`;
    if (totalBuffet > 0) htmlDetalle += `• Buffet todo incluido (${invitados} pers.): <strong>S/ ${totalBuffet.toLocaleString("es-PE")}</strong><br>`;
    if (totalSillas + totalMesas > 0) htmlDetalle += `• Sillas y mesas: <strong>S/ ${(totalSillas + totalMesas).toLocaleString("es-PE")}</strong><br>`;
    if (totalPista + totalGrass + totalSalitas > 0) htmlDetalle += `• Pista, grass y salitas lounge: <strong>S/ ${(totalPista + totalGrass + totalSalitas).toLocaleString("es-PE")}</strong><br>`;
    if (totalExtras > 0) htmlDetalle += `• Paquetes y servicios adicionales: <strong>S/ ${totalExtras.toLocaleString("es-PE")}</strong><br>`;
    if (htmlDetalle === "") htmlDetalle = "Selecciona las opciones de tu evento para calcular tu inversión.";

    document.getElementById("detalle-calculo").innerHTML = htmlDetalle;
    document.getElementById("total-final").textContent = `Inversión Total: S/ ${granTotal.toLocaleString("es-PE")}`;

    const imagenesSeleccionadas = [];
    if (opcionToldo.dataset.img) imagenesSeleccionadas.push({ url: opcionToldo.dataset.img, titulo: opcionToldo.text });
    if (checkBuffet.checked) imagenesSeleccionadas.push({ url: checkBuffet.dataset.img, titulo: "Buffet Todo Incluido" });
    if (opcionSilla.dataset.img) imagenesSeleccionadas.push({ url: opcionSilla.dataset.img, titulo: opcionSilla.text.split("(")[0].trim() });
    if (cantMesasRedondas > 0) imagenesSeleccionadas.push({ url: inputMesasRedondas.dataset.img, titulo: "Mesas Redondas Vestidas" });
    if (cantMesasLargas > 0) imagenesSeleccionadas.push({ url: inputMesasLargas.dataset.img, titulo: "Mesas Largas" });
    if (metrosPista > 0) imagenesSeleccionadas.push({ url: inputPista.dataset.img, titulo: "Pista de Baile" });
    if (cantGrassM2 > 0) imagenesSeleccionadas.push({ url: inputGrass.dataset.img, titulo: "Grass Sintético" });
    if (cantSalitas > 0) imagenesSeleccionadas.push({ url: inputSalitas.dataset.img, titulo: "Salitas Lounge" });
    checksExtras.forEach(chk => {
        if (chk.dataset.img) imagenesSeleccionadas.push({ url: chk.dataset.img, titulo: chk.dataset.nombre });
    });

    const seccionVisual = document.getElementById("seccion-visual");
    const galeria = document.getElementById("galeria-preview");
    if (imagenesSeleccionadas.length > 0) {
        seccionVisual.style.display = "block";
        galeria.innerHTML = imagenesSeleccionadas.map(item => `
            <div class="tarjeta-img" onclick="abrirModal('${item.url}', '${item.titulo}')">
                <img src="${item.url}" alt="${item.titulo}">
                <span>${item.titulo}</span>
            </div>
        `).join("");
    } else {
        seccionVisual.style.display = "none";
    }

       // 10. Mensaje para WhatsApp con enlaces directos a las fotos elegidas
    const dominioWeb = "https://cotizador-eventos-myr.netlify.app";
    const textoExtrasWA = nombresExtras.length > 0 ? nombresExtras.join(", ") : "Ninguno";
    
    let enlacesFotosWA = "";
    if (imagenesSeleccionadas.length > 0) {
        enlacesFotosWA = `%0A%0A📸 *Modelos visuales seleccionados:*%0A` + 
            imagenesSeleccionadas.map(item => `• ${item.titulo}: ${dominioWeb}/${item.url}`).join("%0A");
    }

    resumenTextoWhatsApp = `Hola *Eventos y Animaciones MYR*, deseo cotizar mi evento:%0A%0A` +
        `👤 *Cliente / Empresa:* ${nombreCliente}%0A` +
        `📅 *Fecha:* ${fechaEvento}%0A` +
        `📍 *Distrito:* ${distritoNombre}%0A` +
        `👥 *Invitados:* ${invitados} personas%0A` +
        `----------------------------------%0A` +
        `• *Toldo:* ${textoToldoWA}%0A` +
        `• *Buffet:* ${checkBuffet.checked ? "Sí (Todo incluido)" : "No"}%0A` +
        `• *Sillas:* ${opcionSilla.text}%0A` +
        `• *Mesas:* ${cantMesasRedondas} redondas, ${cantMesasLargas} largas%0A` +
        `• *Pista de baile:* ${metrosPista} m lineales (1.20x2.40m)%0A` +
        `• *Grass sintético:* ${cantGrassM2} m²%0A` +
        `• *Salitas Lounge:* ${cantSalitas} juegos%0A` +
        `• *Adicionales:* ${textoExtrasWA}%0A` +
        `%0A💰 *INVERSIÓN TOTAL: S/ ${granTotal.toLocaleString("es-PE")}*` +
        enlacesFotosWA;

}

const modal = document.getElementById("modal-visor");
const imgAmpliada = document.getElementById("img-ampliada");
const tituloAmpliado = document.getElementById("titulo-ampliado");

function abrirModal(url, titulo) {
    imgAmpliada.src = url;
    tituloAmpliado.textContent = titulo;
    modal.style.display = "flex";
}
document.getElementById("cerrar-modal").addEventListener("click", () => modal.style.display = "none");
modal.addEventListener("click", (e) => { if (e.target === modal) modal.style.display = "none"; });

contenedor.addEventListener("input", calcularCotizacion);
document.getElementById("btn-calcular").addEventListener("click", () => {
    calcularCotizacion();
    document.getElementById("caja-resumen").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("btn-whatsapp").addEventListener("click", function() {
    const url = `https://wa.me/${TARIFAS.telefonoWhatsApp}?text=${resumenTextoWhatsApp}`;
    window.open(url, "_blank");
});

calcularCotizacion();

