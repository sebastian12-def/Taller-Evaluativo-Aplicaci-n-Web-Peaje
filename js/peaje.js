export class Peaje {
  constructor() {
    this.automoviles = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
    this.abierto = false;
  }

  abrirPeaje() {
    this.automoviles = 0;
    this.buses = 0;
    this.camiones = 0;
    this.total = 0;
    this.abierto = true;
  }

  cerrarPeaje() {
    this.abierto = false;
  }

  registrarVehiculo(tipo) {
    if (!this.abierto) return; // 

    switch (tipo) {
      case "automovil":
        this.automoviles++;
        this.total += 5000;
        break;
      case "bus":
        this.buses++;
        this.total += 10000;
        break;
      case "camion":
        this.camiones++;
        this.total += 15000;
        break;
    }
  }

  getEstadisticas() {
    return {
      automoviles: this.automoviles,
      buses: this.buses,
      camiones: this.camiones,
      total: this.total,
      abierto: this.abierto
    };
  }
}
