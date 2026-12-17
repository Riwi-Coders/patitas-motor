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
}


module.exports = ListaEnlazada;