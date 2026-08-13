const CANTIDAD_DIGITOS = 6;
const CODIGO_CORRECTO = "123456";
const CODIGO_EASTER_EGG = "011209"; // combinacion easter egg

// referencias
const contenedorCasillas = document.getElementById("contenedorCasillas");
const botonIngresar = document.getElementById("botonIngresar");
const botonReenviar = document.getElementById("botonReenviar");
const enlaceCancelar = document.getElementById("enlaceCancelar");
const mensajeEstado = document.getElementById("mensajeEstado");

// casillas generadas
let casillas = [];

// controlar arcoiris
let intervaloArcoiris = null;

// casillas de código dinámicamente
function crearCasillas() {
    contenedorCasillas.innerHTML = ""; // limpiar si se reenvía el código
    casillas = [];

    for (let i = 0; i < CANTIDAD_DIGITOS; i++) {
        const casilla = document.createElement("input");
        casilla.maxLength = 1; // solo un carácter por casilla
        casilla.inputMode = "numeric";
        casilla.classList.add("casilla-codigo");
        casilla.dataset.indice = i;

        casilla.addEventListener("input", manejarEntradaNumero); // usuario escribe un número
        casilla.addEventListener("keydown", manejarTeclaBorrar); // borrar y regresar a la casilla anterior

        contenedorCasillas.appendChild(casilla);
        casillas.push(casilla);
    }

    // Poner el foco en la primera casilla al iniciar
    casillas[0].focus();
}

// cada vez que el usuario escribe un número
function manejarEntradaNumero(evento) {
    const casillaActual = evento.target;

    // solo números
    casillaActual.value = casillaActual.value.replace(/[^0-9]/g, "");

    if (casillaActual.value !== "") {
        casillaActual.classList.add("llena");

        // auto pasar el foco a la siguiente casilla
        const siguienteIndice = parseInt(casillaActual.dataset.indice) + 1;
        if (siguienteIndice < CANTIDAD_DIGITOS) {
            casillas[siguienteIndice].focus();
        }
    } else {
        casillaActual.classList.remove("llena");
    }

    revisarSiEstaCompleto();
}

// permite borrar y volver a la casilla anterior
function manejarTeclaBorrar(evento) {
    const casillaActual = evento.target;

    if (evento.key === "Backspace" && casillaActual.value === "") {
        const anteriorIndice = parseInt(casillaActual.dataset.indice) - 1;
        if (anteriorIndice >= 0) {
            casillas[anteriorIndice].focus();
        }
    }
}

// revisa si todas las casillas están llenas. activa/desactiva el color del btn
function revisarSiEstaCompleto() {
    const todasLlenas = casillas.every(casilla => casilla.value !== "");

    if (todasLlenas) {
        botonIngresar.classList.add("activo");
        botonIngresar.disabled = false;
    } else {
        botonIngresar.classList.remove("activo");
        botonIngresar.disabled = true;
        mensajeEstado.textContent = "";
        mensajeEstado.className = "mensaje-estado";
    }
}

// obtiene el código completo escrito por el usuario
function obtenerCodigoIngresado() {
    return casillas.map(casilla => casilla.value).join("");
}

//verifica el codigo al presionar el btn
function verificarCodigo() {
    
    if (!botonIngresar.classList.contains("activo")) return; // hacer nada si el btn esta deshabilitado

    const codigoIngresado = obtenerCodigoIngresado();

    // revisamos si es el easter egg
    if (codigoIngresado === CODIGO_EASTER_EGG) {
        activarEasterEgg();
        return;
    }

    // verificación normal 
    if (codigoIngresado === CODIGO_CORRECTO) {
        mensajeEstado.textContent = "✔ Código correcto";
        mensajeEstado.className = "mensaje-estado correcto";
    } else {
        mensajeEstado.textContent = "✘ Código incorrecto, intenta de nuevo";
        mensajeEstado.className = "mensaje-estado incorrecto";
    }
}

// EASTER EGG (--matiz gira sin parar y recorre todo el arcoíris)
function activarEasterEgg() {
    mensajeEstado.textContent = "🌈 ¡Easter egg activado!";
    mensajeEstado.className = "mensaje-estado especial";

    // no crear intervalo duplicado si ya estaba girando
    if (intervaloArcoiris !== null) return;

    const raiz = document.documentElement;
    let matizActual = 0;

    // cada 30 sumamos 1 grado al matiz
    intervaloArcoiris = setInterval(() => {
        matizActual = (matizActual + 1) % 360; // al llegar a 360 vuelve a 0
        raiz.style.setProperty("--matiz", matizActual);
    }, 30);
}

// detiene el bucle del arcoíris 
function detenerEasterEgg() {
    if (intervaloArcoiris !== null) {
        clearInterval(intervaloArcoiris);
        intervaloArcoiris = null;
    }

    document.documentElement.style.setProperty("--matiz", 0);
    mensajeEstado.textContent = "";
    mensajeEstado.className = "mensaje-estado";
}

// reiniciar las casillas 
function reiniciarCasillas() {
    mensajeEstado.textContent = "";
    mensajeEstado.className = "mensaje-estado";
    botonIngresar.classList.remove("activo");
    botonIngresar.disabled = true;
    crearCasillas();
}

//opcion de cancelar todo
function cancelarTodo() {
    detenerEasterEgg();
    reiniciarCasillas();
}

// Eventos de los botones
botonIngresar.addEventListener("click", verificarCodigo);
botonReenviar.addEventListener("click", reiniciarCasillas);
enlaceCancelar.addEventListener("click", cancelarTodo);

// Iniciar la aplicación creando las casillas por primera vez
crearCasillas();