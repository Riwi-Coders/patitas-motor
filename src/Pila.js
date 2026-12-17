const Nodo = require("./Nodo");

class Pila {
    constructor() {
        this.tope = null;
        this.longitud = 0;
    }
    estaVacia() { return this.longitud === 0; }
    tamanio() { return this.longitud; }

    apilar(dato) {
        const nuevo = new Nodo(dato);
        nuevo.siguiente = this.tope;
        this.tope = nuevo;
        this.longitud++;
    }

    desapilar() {
        if (this.estaVacia()) return null;
        const saliente = this.tope;
        this.tope = saliente.siguiente;
        saliente.siguiente = null;
        this.longitud--;
        return saliente.dato;
    }

    verTope() { return this.estaVacia() ? null : this.tope.dato; }
}

module.exports = Pila;