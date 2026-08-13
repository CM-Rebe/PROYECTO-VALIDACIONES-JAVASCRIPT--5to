// referencias
const inputTarjeta = document.getElementById('numeroTarjeta');
const cajitaResultado = document.getElementById('cajitaResultado');
const textoResultado = document.getElementById('textoResultado');

// que tarjeta es
function detectarTipoTarjeta(numero) {

    // solo digitos
    const numeroLimpio = numero.replace(/\s/g, '');

    // sin tarjeta
    if (numeroLimpio.length === 0) {
        return null;
    }

    // VISA
    if (numeroLimpio.startsWith('4')) {
        return 'VISA';
    }

    // MASTERCARD 1
    const primerosDosDigitos = parseInt(numeroLimpio.substring(0, 2), 10);
    if (primerosDosDigitos >= 51 && primerosDosDigitos <= 55) {
        return 'MASTERCARD';
    }

    // MASTERCARD 2
    if (numeroLimpio.length >= 4) {
        const primerosCuatroDigitos = parseInt(numeroLimpio.substring(0, 4), 10);
        if (primerosCuatroDigitos >= 2221 && primerosCuatroDigitos <= 2720) {
            return 'MASTERCARD';
        }
    }

    return null;
}

// actualizar cajita
function actualizarCajita(tipoTarjeta) {

    // cambiar cajita
    cajitaResultado.classList.remove('visa', 'mastercard');

    if (tipoTarjeta === 'VISA') {
        cajitaResultado.classList.add('visa');
        textoResultado.textContent = 'VISA';
    } else if (tipoTarjeta === 'MASTERCARD') {
        cajitaResultado.classList.add('mastercard');
        textoResultado.textContent = 'MASTERCARD';
    } else {
        textoResultado.textContent = '?';
    }
}

// número agregando espacios cada 4 dígitos
function formatearNumeroTarjeta(valor) {
    const soloNumeros = valor.replace(/\D/g, ''); // deja solo dígitos
    const grupos = soloNumeros.match(/.{1,4}/g); // separa de a 4
    return grupos ? grupos.join(' ') : '';
}

// el usuario escribe algo
inputTarjeta.addEventListener('input', function () {

    // número con espacios
    const valorFormateado = formatearNumeroTarjeta(inputTarjeta.value);
    inputTarjeta.value = valorFormateado;

    // tipo de tarjeta y actualizamos la cajita
    const tipoDetectado = detectarTipoTarjeta(valorFormateado);
    actualizarCajita(tipoDetectado);
});