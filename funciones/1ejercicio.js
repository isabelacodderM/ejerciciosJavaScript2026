sumar();

function sumar (){
    //entradas
    let numero1 = 5;
    let numero2 = 6;
    let numero3 = 32;
    let numero4 = 12;
    let numero5 = 8;
    let resultado = 0;
    //procesos
   resultado = numero1 + numero2 + numero3 + numero4 + numero5;
    //salidas
    console.log(`El resultado es ${resultado}`);
}
    

function saludar( nombre){
    let mensaje = `hola, ${nombre}`;
    console.log(mensaje);

}
saludar('juan');
saludar('juana');

function multiplicar ( num1, num2){
    let mult = num1 * num2;
    return mult; // devolver el resultado, devuelve el valor al terminar la funcion
}
console.log(multiplicar(5,6));

console.log(multiplicar(5,6));
let res = multiplicar(12,2);
console.log(res);
multiplicar(5,4)

console.error("ocurrio un error");

//con

function puedeConducir (edad, licencia)
{
    if (edad >= 16 && licencia === "true"){
        console.log  (`Permitido para conducir`);
    } else {
        console.log (`No tiene permitido conducir`);
    }
}
puedeConducir (19, `false`)

//sin
function puedeConducir (){
   
let edad = 16;
let licencia = true;

if ( edad >= 16 && licencia === true)
{
    console.log (`Permitido para conducir`);
} else {
    console.log (`No tiene permitido conducir`);
}

}
puedeConducir();

//con
function puedeEntrar (edad, permiso){
    if (edad >= 18 || permiso === true){
        console.log (`tiene permitido entrar a la disco`);
    }else {
        console.log (`No tiene permitido entrar a la disco`);
    }    
}
puedeEntrar (17, false)
puedeEntrar (15, false)
puedeEntrar (13, true)

//sin 
function puedeEntrar (){
edad = 16;
permiso = false;

if (edad >= 18 || permiso === true){
    console.log (`Puede entrar a la disco`);
} else{
    console.log (`No puede entrar a la disco`)
}
puedeEntrar();





}