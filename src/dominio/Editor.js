const Pila = require("../estructuras/Pila");

class Editor {
    constructor(registro) {
        this.registro = registro;
        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);
        const posicion = this.registro.obtenerHistorial(mascota).obtenerTamanio() - 1;
        this.pilaDeshacer.apilar({ tipo: "agregar", mascota, atencion, posicion });
        this.pilaRehacer = new Pila();               // una acción nueva vacía rehacer
    }

    eliminar(mascota, condicion) {
        const lista = this.registro.obtenerHistorial(mascota);
        if (!lista) return null;
        const posicion = lista.indiceDe(condicion);
        if (posicion === -1) return null;
        const atencion = lista.eliminar(condicion);
        this.pilaDeshacer.apilar({ tipo: "eliminar", mascota, atencion, posicion });
        this.pilaRehacer = new Pila();
        return atencion;
    }

    deshacer() {
        const a = this.pilaDeshacer.desapilar();
        if (a === null) return false;
        const lista = this.registro.obtenerHistorial(a.mascota);
        if (a.tipo === "agregar") lista.eliminar((x) => x === a.atencion);
        else lista.insertarEnPosicion(a.posicion, a.atencion);   // vuelve a su lugar
        this.pilaRehacer.apilar(a);
        return true;
    }

    rehacer() {
        const a = this.pilaRehacer.desapilar();
        if (a === null) return false;
        const lista = this.registro.obtenerHistorial(a.mascota);
        if (a.tipo === "agregar") lista.insertarEnPosicion(a.posicion, a.atencion);
        else lista.eliminar((x) => x === a.atencion);
        this.pilaDeshacer.apilar(a);
        return true;
    }
}

module.exports = Editor;