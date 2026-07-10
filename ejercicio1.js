let notas = [];

agregarElemento = function(){
    
    notas.push(5);
    notas.push(10);
    console.log(notas.length);
}
calcularPromedio = function(){
    let sumaNota = 0;
    let promedio;
    for(let i = 0; i < notas.length; i++){
        sumaNota += notas[i];
    }
   promedio = sumaNota / notas.length;
   console.log("Promedio" + promedio);
   return promedio;

}
function recorrerArreglo(){
    let notaR;
    for(let i = 0; i < notas.length; i++){
        notaR = notas[i];
        console.log(notaR);
    }

}
function probarAgregar(){
    let notaRecuperada;
    notaRecuperada = recuperarInt("txtNota");
    agregarNota(notaRecuperada);
}
agregarNota = function(nota){
    notas.push(nota);
    
}