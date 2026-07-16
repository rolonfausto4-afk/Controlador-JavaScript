// export default class Api__model
//export class Api__model from "./cliente_modelo"

const ApiModel = new Api__model()

function hacerBucle (){
    for(let i = 0; i<100; i++){
        console.log(i);
    };
};

async function hacerSaludo (){
    const info = await hacerBucle(); //almacenar la respuesta esperada en una variable
    console.log("Hello World...")
};

const infoCliente= {
    "nombre" : "Nelson",
    "apellido" : "Rincon",
    "rol" : "Vendedor"
};

const boton = document.getElementById("Boton__registrar");
console.log(boton);

boton.addEventListener("click" , ()=>{
    ApiModel.guardar_cliente("InfoCliente", infoCliente)
    ApiModel.imprimirLista("InfoCliente")
});