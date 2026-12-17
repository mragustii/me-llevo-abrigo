const formulario = document.querySelector("#formulario-tiempo");
const campoOrigen = document.querySelector("#origen");
const campoDestino = document.querySelector("#destino");
const campoUmbral = document.querySelector("#umbral");
const aviso = document.querySelector("#aviso");

const celdasOrigen = document.querySelectorAll("#resultados tbody tr:first-child td");
const celdasDestino = document.querySelectorAll("#resultados tbody tr:last-child td");
const botonComparar = formulario.querySelector("button[type='submit']");

const sugerenciasDestino = document.querySelector("#sugerencias-destino");
const opcionesDestino = Array.from(campoOrigen.options).slice(1);
const botonPlegar = document.querySelector("#boton-plegar");
const botonModo = document.querySelector("#boton-modo");

// Coordenadas de las ciudades: [latitud, longitud].
const ciudades = {
    amsterdam: [52.37, 4.89],
    barcelona: [41.39, 2.17],
    berlin: [52.52, 13.41],
    bruselas: [50.85, 4.35],
    dublin: [53.35, -6.26],
    lisboa: [38.72, -9.14],
    londres: [51.51, -0.13],
    madrid: [40.42, -3.70],
    milan: [45.46, 9.19],
    paris: [48.86, 2.35],
    praga: [50.08, 14.44],
    roma: [41.90, 12.50],
    sevilla: [37.39, -5.99],
    valencia: [39.47, -0.38],
    viena: [48.21, 16.37]
};

// Buscar destinos sin distinguir mayúsculas ni tildes.
function normalizarTexto(texto) {
    return texto.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

function buscarCiudadDestino(texto) {
    const nombre = normalizarTexto(texto);

    return opcionesDestino.find(function (opcion) {
        return normalizarTexto(opcion.textContent) === nombre;
    });
}

function actualizarSugerencias() {
    const busqueda = normalizarTexto(campoDestino.value);

    campoDestino.setCustomValidity("");
    sugerenciasDestino.replaceChildren();
    sugerenciasDestino.hidden = true;

    if (busqueda === "" || buscarCiudadDestino(campoDestino.value)) {
        return;
    }

    const coincidencias = opcionesDestino.filter(function (opcion) {
        return normalizarTexto(opcion.textContent).includes(busqueda);
    });

    coincidencias.forEach(function (opcion) {
        const fila = document.createElement("li");
        const boton = document.createElement("button");

        boton.type = "button";
        boton.textContent = opcion.textContent.trim();

        boton.addEventListener("click", function () {
            campoDestino.value = boton.textContent;
            actualizarSugerencias();
            campoDestino.focus();
        });

        fila.append(boton);
        sugerenciasDestino.append(fila);
    });

    sugerenciasDestino.hidden = coincidencias.length === 0;
}

campoDestino.addEventListener("input", actualizarSugerencias);

// Consultar la temperatura actual de una ciudad.
async function obtenerTemperatura(ciudad) {
    const [latitud, longitud] = ciudades[ciudad];
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitud}&longitude=${longitud}&current=temperature_2m`;

    const respuesta = await fetch(url);

    if (!respuesta.ok) {
        throw new Error("La consulta del tiempo ha fallado.");
    }

    const datos = await respuesta.json();
    const temperatura = datos.current?.temperature_2m;

    if (!Number.isFinite(temperatura)) {
        throw new Error("Falta la temperatura en la respuesta.");
    }

    return temperatura;
}

// Comparar las temperaturas y mostrar el aviso de abrigo.
formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const origen = campoOrigen.value;
    const ciudadDestino = buscarCiudadDestino(campoDestino.value);

    if (!ciudadDestino) {
        campoDestino.setCustomValidity("Elige una ciudad de la lista.");
        campoDestino.reportValidity();
        return;
    }

    const destino = ciudadDestino.value;
    const umbral = campoUmbral.valueAsNumber;
    const nombreOrigen = campoOrigen.selectedOptions[0].textContent.trim();
    const nombreDestino = ciudadDestino.textContent.trim();

    sugerenciasDestino.hidden = true;
    aviso.textContent = "Consultando el tiempo…";
    botonComparar.disabled = true;

    celdasOrigen[0].textContent = "Origen";
    celdasOrigen[1].textContent = "—";
    celdasDestino[0].textContent = "Destino";
    celdasDestino[1].textContent = "—";

    try {
        const temperaturaOrigen = await obtenerTemperatura(origen);
        const temperaturaDestino = await obtenerTemperatura(destino);

        celdasOrigen[0].textContent = nombreOrigen;
        celdasOrigen[1].textContent = `${temperaturaOrigen} °C`;
        celdasDestino[0].textContent = nombreDestino;
        celdasDestino[1].textContent = `${temperaturaDestino} °C`;

        if (temperaturaDestino < umbral) {
            aviso.textContent = `En ${nombreDestino} hace ${temperaturaDestino} °C. ¡Llévate abrigo!`;
        } else {
            aviso.textContent = `En ${nombreDestino} hace ${temperaturaDestino} °C. Con el límite que has elegido, puedes ir sin abrigo.`;
        }
    } catch (error) {
        aviso.textContent = "No se ha podido consultar el tiempo. Inténtalo de nuevo.";
    } finally {
        botonComparar.disabled = false;
    }
});

// Ocultar o mostrar el formulario.
botonPlegar.addEventListener("click", function () {
    formulario.hidden = !formulario.hidden;
    botonPlegar.setAttribute("aria-expanded", String(!formulario.hidden));

    if (formulario.hidden) {
        botonPlegar.textContent = "Mostrar formulario";
    } else {
        botonPlegar.textContent = "Ocultar formulario";
    }
});

// Alternar entre la vista clara y la oscura.
botonModo.addEventListener("click", function () {
    const modoOscuroActivo = document.body.classList.toggle("modo-oscuro");
    botonModo.setAttribute("aria-pressed", String(modoOscuroActivo));
});