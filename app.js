/*
let titulo = document.querySelector('h1');
titulo.innerHTML = 'Juego del número secreto';

let parrafo = document.querySelector('p');
parrafo.innerHTML = 'Indica un número del 1 al 10:'
*/
let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroMaximoIntentos = Math.floor(numeroMaximo/3);

function asignarTextoElemento(elemento,texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}
function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);

    //console.log(intentos);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p', `Acertaste el número en ${intentos} ${(intentos === 1) ? 'intento' : 'intentos'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p', `El número secreto es menor a ${numeroDeUsuario}. Te quedan ${numeroMaximoIntentos-intentos} intentos disponibles`);
        } else {
            asignarTextoElemento('p', `El número secreto es mayor a ${numeroDeUsuario}. Te quedan ${numeroMaximoIntentos-intentos} intentos disponibles`);
        }
        intentos++;
        limpiarCaja();
        perdisteMensaje();
    }
    return;
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Sí ya sorteamos todos los números
    if(listaNumerosSorteados.length == Math.floor(numeroMaximo/2)){
        alert("Ya se sortearon la mitad de los números posibles, ahora se podrán volver a repetir");
        listaNumerosSorteados.length = 0;
        intentos = 1;
        return generarNumeroSecreto();
    } else {
        //Sí el número sorteado está incluido en la lista
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            //Sí el número sorteado NO está incluido en la lista
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p', `Indica un número del 1 a ${numeroMaximo}!\n Tienes ${numeroMaximoIntentos} intentos disponibles`);
    numeroSecreto = generarNumeroSecreto();
    //console.log(numeroSecreto);
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiamos la caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números
    //Generar el número aleatorio
    //Inicializar el número de intentos
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego
    document.querySelector('#reiniciar').setAttribute("disabled", 'true');
}

function perdisteMensaje(){
    if (intentos-1 == numeroMaximoIntentos){
        alert('Lo siento, pero perdiste ya que usaste tus '+(intentos-1)+" intentos");
        listaNumerosSorteados.pop();
        condicionesIniciales();
        
    }
}

condicionesIniciales();



