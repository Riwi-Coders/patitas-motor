const Nodo = require("./Nodo");

class Cola {
    constructor() {
        this.frente = null;
        this.final = null;
        this.longitud = 0;
    }

    estaVacia() { return this.longitud === 0; }
    tamanio() { return this.longitud; }

    encolar(turno) {
        const nuevo = new Nodo(turno);
        if (this.estaVacia()) {
            this.frente = nuevo;
        } else {
            this.final.siguiente = nuevo;
        }
        this.final = nuevo;
        this.longitud++;
    }

    desencolar() {
        if (this.estaVacia()) return null;
        const saliente = this.frente;
        this.frente = saliente.siguiente;
        if (this.frente === null) this.final = null;   // salió el último
        saliente.siguiente = null;
        this.longitud--;
        return saliente.dato;
    }

    verFrente() {
        return this.estaVacia() ? null : this.frente.dato;
    }
}

module.exports = Cola;