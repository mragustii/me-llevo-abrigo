const formulario = document.querySelector("#formulario-tiempo");
const campoOrigen = document.querySelector("#origen");
const campoDestino = document.querySelector("#destino");
const campoUmbral = document.querySelector("#umbral");
const aviso = document.querySelector("#aviso");

const celdasOrigen = document.querySelectorAll("#resultados tbody tr:first-child td");
const celdasDestino = document.querySelectorAll("#resultados tbody tr:last-child td");
const botonComparar = formulario.querySelector("button[type='submit']");

// Cada ciudad tiene dos números: [latitud, longitud].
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

formulario.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const origen = campoOrigen.value;
    const destino = campoDestino.value;
    const umbral = campoUmbral.valueAsNumber;

    const nombreOrigen = campoOrigen.selectedOptions[0].textContent;
    const nombreDestino = campoDestino.selectedOptions[0].textContent;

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