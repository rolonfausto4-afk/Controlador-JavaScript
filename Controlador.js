import { ApiModel } from "./Modelo_API.js";
import { UsuarioModel } from "./Modelo_cliente.js";

const ObjApiModel = new ApiModel();//instanceo la api

const CamposTexto = document.querySelectorAll("input"); //selecciono los campos
const Form = document.querySelector("form")//selecciono el formulario

const boton = document.getElementById("Boton__registrar");//selecciono el boton 


boton.addEventListener("click", (e) => {
    e.preventDefault(); //quito funciones predeterminadas que tenga el usuario

    const ObjUsuario = new UsuarioModel(
        CamposTexto[0].value,
        CamposTexto[1].value,
        CamposTexto[2].value
    ); //guardo en cada como argunmento en cada parametro relacionado al cliente el campo asignado a este 

    if(ObjUsuario.ValidarNombre() && !ObjApiModel.VerificarClienteDuplicado(ObjUsuario)){
        ObjApiModel.GuardarCliente(ObjUsuario);

        ObjUsuario.SaludoUsuario()
    }else{
        alert("cliente ya puesto / nombre demasiado corto")
    }

    Form.reset()
});