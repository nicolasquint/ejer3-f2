const pesosInput = document.getElementById("pesos");
const cotizacionInput = document.getElementById("cotizacion");
const resultado = document.getElementById("resultado");
const autoUpdateCheckbox = document.getElementById("autoUpdate");
const ultimaActualizacion = document.getElementById("ultima-actualizacion");

let intervalo = null;

function calcularConversion() {
  const pesos = parseFloat(pesosInput.value) || 0;
  const cotizacion = parseFloat(cotizacionInput.value) || 0;
  if (cotizacion > 0) {
    const dolares = (pesos / cotizacion).toFixed(2);
    resultado.textContent = `Resultado en USD: $${dolares}`;
  } else {
    resultado.textContent = "Resultado en USD: $0";
  }
}

pesosInput.addEventListener("input", calcularConversion);
cotizacionInput.addEventListener("input", calcularConversion);

function actualizarCotizacion() {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "https://api.bluelytics.com.ar/v2/latest");
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      const data = JSON.parse(xhr.responseText);
      const cotizacionBlue = data.blue.value_sell; 
      cotizacionInput.value = cotizacionBlue;
      calcularConversion();

      const ahora = new Date();
      ultimaActualizacion.textContent = 
        `Última actualización: ${ahora.toLocaleString()}`;
    }
  };
  xhr.send();
}


autoUpdateCheckbox.addEventListener("change", function () {
  if (this.checked) {
    actualizarCotizacion();
    intervalo = setInterval(actualizarCotizacion, 2000);
  } else {
    clearInterval(intervalo);
    ultimaActualizacion.textContent = "";
  }
});
