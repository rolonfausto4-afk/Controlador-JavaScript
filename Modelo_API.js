export class ApiModel {
    constructor(){
        if(localStorage.getItem("Clientes")===null || localStorage.getItem("Clientes")===undefined){
            localStorage.setItem("Clientes",JSON.stringify([]))
        }

        this.Lista = JSON.parse(localStorage.getItem("Clientes"));
    }
    
    GuardarCliente(objCliente) {
        this.Lista.push(objCliente);
        this.ActualizarLocal()
    }

    ImprimirLocal() {
        const info = localStorage.getItem("Clientes");
        console.log(info);
    }

    VerificarClienteDuplicado(ObjCliente){
        return this.Lista.some(clientes => clientes.nombre == ObjCliente.nombre && clientes.apellido == ObjCliente.apellido && clientes.rol == ObjCliente.rol)
    }

    ObtenerLista(){
        return this.Lista = JSON.parse(localStorage.getItem("Clientes"));
    }

    ActualizarLocal(){
        localStorage.setItem("Clientes", JSON.stringify(this.Lista))
    }
}

export default ApiModel;