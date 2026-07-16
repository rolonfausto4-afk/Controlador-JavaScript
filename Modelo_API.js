class Api__model{
    guardar_cliente(listaCliente,objCliente){
        localStorage.setItem(listaCliente, JSON.stringify([]));
        const lista = JSON.parse(localStorage.getItem(listaCliente))
        lista.push(objCliente)
        localStorage.setItem(listaCliente, JSON.stringify(lista))
    }

    imprimirLista(listaCliente){
        const info = localStorage.getItem(listaCliente);
        console.log(info);
    }
}