export class UsuarioModel {
    constructor(datoNombre, datoApellido, datoRol) {
        this.nombre = datoNombre;
        this.apellido = datoApellido;
        this.rol = datoRol;
    }

    getNombre() {
        return this.nombre;
    }

    setNombre(nuevoNombre) {
        this.nombre = nuevoNombre;
    }

    getApellido() {
        return this.apellido;
    }

    setApellido(nuevoApellido) {
        this.apellido = nuevoApellido;
    }

    getRol() {
        return this.rol;
    }

    setRol(nuevoRol) {
        this.rol = nuevoRol;
    }

    ValidarNombre(){
        if(this.nombre.length > 3){
            return true
        }else{
            return false
        }
    }

    SaludoUsuario(){
        alert(`Cordial Saludo a ${this.nombre} ${this.apellido}`)
    }
}

export default UsuarioModel;