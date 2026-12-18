const ListaEnlazada = require("../estructuras/ListaEnlazada");

class RegistroClinico {
    constructor() {
        this.historiales = new Map();
    }

    registrarAtencion(mascota, atencion) {
        if (!this.historiales.has(mascota)) {
            this.historiales.set(mascota, new ListaEnlazada());
        }
        this.historiales.get(mascota).agregarAlFinal(atencion);
    }

    obtenerHistorial(mascota) {
        return this.historiales.get(mascota);
    }

    costoTotal(mascota) {
        let total = 0;
        this.obtenerHistorial(mascota).recorrer((a) => { total += a.costo; });
        return total;
    }

    ultimaVacunacion(mascota) {
        let ultima = null;
        const lista = this.obtenerHistorial(mascota);
        lista.recorrer((a) => {
            if (a.motivo.startsWith("Vacunación")) ultima = a;
        });
        if (ultima === null) return null;
        return lista.buscar((a) => a === ultima);
    }
}

module.exports = RegistroClinico;