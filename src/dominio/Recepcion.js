const Cola = require("../estructuras/Cola");

class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === "urgencia") this.urgencias.encolar(turno);
        else this.generales.encolar(turno);
    }

    // Revisa primero las urgencias. Devuelve null si no hay nadie.
    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) return this.urgencias.desencolar();
        return this.generales.desencolar();
    }

    hayEspera() {
        return !this.urgencias.estaVacia() || !this.generales.estaVacia();
    }
}

module.exports = Recepcion;