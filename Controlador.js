function hacerBucle (){
    for(let i = 0; i<10000; i++){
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
    const infoStorage = localStorage.getItem("cliente");
    console.log(infoStorage);

    localStorage.setItem("infoCliente", JSON.stringify(infoCliente));
    localStorage.setItem("infoToken" , JSON.stringify([]));
    localStorage.setItem("infoApi" , JSON.stringify([]));
    localStorage.setItem("infoProducto" , JSON.stringify([]));
    hacerSaludo()
});