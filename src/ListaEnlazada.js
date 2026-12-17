const Nodo = require("./Nodo");

class ListaEnlazada {
    constructor(){
        this.cola = null;
        this.cabeza = null;
        this.tamanio = 0;
    }

    estaVacia(){
        return this.tamanio === 0
    }

    obtenerTamanio(){
        return this.tamanio
    }

    agregarAlInicio(dato){
        const nuevoNodo = new Nodo(dato)
        
        if (this.estaVacia()){
            this.cola = nuevoNodo
            this.cabeza = nuevoNodo
        } else {
            nuevoNodo.siguiente = this.cabeza
            this.cabeza = nuevoNodo;
        }
        this.tamanio++

    }

    agregarAlFinal(dato){
        const nuevoNodo = new Nodo(dato);
        
        if(this.estaVacia()){
            this.cola = nuevoNodo
            this.cabeza = nuevoNodo
        } else {
            this.cola.siguiente = nuevoNodo
            this.cola = nuevoNodo
        }
        this.tamanio++
    }

    recorrer(callback){
        let actual = this.cabeza;
        while (actual !== null) {
            callback(actual.dato)
            actual = actual.siguiente;
        }
    }

    aArreglo(){
        const resultado = [];
        this.recorrer((dato) => {
            resultado.push(dato);
        });
        return resultado;
    }

    buscar(condicion){
        let actual = this.cabeza;
        while (actual !== null){
            if (condicion(actual.dato)) return actual.dato;
            actual = actual.siguiente;
        }
        return null;
    }

    insertarDespuesDe(condicion, dato){
        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)){
            actual = actual.siguiente;
        }
        if (actual === null) return false;

        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = actual.siguiente;
        actual.siguiente = nuevoNodo; 
        if (actual === this.cola) this.cola = nuevoNodo;
        this.tamanio++;
        return true;
    }

    eliminar(condicion){
        let anterior = null;
        let actual = this.cabeza;
        while (actual !== null && !condicion(actual.dato)){
            anterior = actual;
            actual = actual.siguiente;
        }
        if (actual === null) return null;

        if (anterior === null){
            this.cabeza = actual.siguiente;
            if (this.cabeza === null) this.cola = null;
        } else {
            anterior.siguiente = actual.siguiente;
            if (actual === this.cola) this.cola = anterior;
        }
        actual.siguiente = null;
        this.tamanio--;
        return actual.dato;
    }

    indiceDe(condicion){
        let actual = this.cabeza;
        let indice = 0;
        while (actual !== null){
            if (condicion(actual.dato)) return indice;
            actual = actual.siguiente;
            indice++;
        }
        return -1;
    }

    insertarEnPosicion(indice, dato){
        if (indice <= 0 || this.estaVacia()) { this.agregarAlInicio(dato); return; }
        if (indice >= this.tamanio) { this.agregarAlFinal(dato); return; }
        let anterior = this.cabeza;
        for (let i = 0; i < indice - 1; i++) anterior = anterior.siguiente;
        const nuevoNodo = new Nodo(dato);
        nuevoNodo.siguiente = anterior.siguiente;
        anterior.siguiente = nuevoNodo;
        this.tamanio++;
    }
}

module.exports = ListaEnlazada;