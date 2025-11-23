function calcular() {
    const anio = parseInt(document.getElementById("anio").value);
    const km = parseFloat(document.getElementById("km").value);
    const combustible = document.getElementById("combustible").value;
    const tipoVehiculo = document.getElementById("tipo").value;

    let co2 = km * 0.21;
    let nox = km * 0.05;
    let pm25 = km * 0.01;

    if (combustible === "diesel") {
        co2 *= 1.2;
        nox *= 1.5;
    }

    if (["camion", "bus", "buseta"].includes(tipoVehiculo)) {
        co2 *= 2;
        nox *= 2;
        pm25 *= 2;
    }

    let indice = (co2 / 1000) * 10;

    if (["camion", "bus", "buseta"].includes(tipoVehiculo)) indice += 5;
    if (anio < 2005) indice += 3;

    let prioridad = "";
    if (indice < 10) prioridad = "prioridad-baja";
    else if (indice < 20) prioridad = "prioridad-media";
    else prioridad = "prioridad-alta";

    let incentivo = "";
    if (prioridad === "prioridad-media") incentivo = "<br><strong>Bono incentivo:</strong> 15% descuento en revisión técnico-mecánica.";
    if (prioridad === "prioridad-alta") incentivo = "<br><strong>Bono incentivo:</strong> 30% descuento en cambio a energía limpia.";

    document.getElementById("resultados").innerHTML = `
        <div class="card ${prioridad}">
            <strong>CO₂ emitido:</strong> ${co2.toFixed(1)} g<br>
            <strong>NOx emitido:</strong> ${nox.toFixed(1)} g<br>
            <strong>PM2.5 emitido:</strong> ${pm25.toFixed(1)} g<br>
            <strong>Índice ambiental:</strong> ${indice.toFixed(1)}<br>
            <strong>Clasificación:</strong> ${prioridad.replace("prioridad-", "").toUpperCase()}
            ${incentivo}
        </div>
    `;

    generarGrafica(co2, nox, pm25);
    generarGraficaArmenia();
}

function generarGrafica(co2, nox, pm25){
    const ctx = document.getElementById("grafica").getContext("2d");

    new Chart(ctx, {
        type: "bar",
        data: {
            labels: ["CO₂", "NOx", "PM2.5"],
            datasets: [{
                label: "Emisiones generadas",
                data: [co2, nox, pm25],
                borderWidth: 2
            }]
        },
        options: { responsive: true }
    });
}

function generarGraficaArmenia(){
    const ctx = document.getElementById("graficaArmenia").getContext("2d");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["2019", "2020", "2021", "2022", "2023", "2024"],
            datasets: [{
                label: "Disminución de contaminación en Armenia",
                data: [68, 55, 49, 42, 39, 33],
                borderWidth: 3,
            }]
        },
        options: { responsive: true }
    });
}
