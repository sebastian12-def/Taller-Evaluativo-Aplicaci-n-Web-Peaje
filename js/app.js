import { Peaje } from "./peaje.js";

const peaje = new Peaje();

// Botones
const btnAbrir = document.getElementById("abrir");
const btnCerrar = document.getElementById("cerrar");
const btnAuto = document.getElementById("auto");
const btnBus = document.getElementById("bus");
const btnCamion = document.getElementById("camion");

// Campos de salida 
const txtAutos = document.getElementById("txtAutos");
const txtBuses = document.getElementById("txtBuses");
const txtCamiones = document.getElementById("txtCamiones");
const txtTotal = document.getElementById("txtTotal");

function actualizarVista() {
  const stats = peaje.getEstadisticas();
  txtAutos.value = stats.automoviles;
  txtBuses.value = stats.buses;
  txtCamiones.value = stats.camiones;
  txtTotal.value = "$" + stats.total;
}

// Eventos
btnAbrir.addEventListener("click", () => {
  peaje.abrirPeaje();
  btnAbrir.disabled = true;
  btnCerrar.disabled = false;
  btnAuto.disabled = btnBus.disabled = btnCamion.disabled = false;
  actualizarVista();
});

btnCerrar.addEventListener("click", () => {
  peaje.cerrarPeaje();
  btnAbrir.disabled = false;
  btnCerrar.disabled = true;
  btnAuto.disabled = btnBus.disabled = btnCamion.disabled = true;
});

btnAuto.addEventListener("click", () => {
  peaje.registrarVehiculo("automovil");
  actualizarVista();
});
btnBus.addEventListener("click", () => {
  peaje.registrarVehiculo("bus");
  actualizarVista();
});
btnCamion.addEventListener("click", () => {
  peaje.registrarVehiculo("camion");
  actualizarVista();
});



