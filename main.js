import './style.css';
import { crearJuego, intentar, temperatura, NIVELES } from './juego.js';

const inputNumero = document.getElementById('numero');
const botonAdivinar = document.getElementById('adivinar');
const botonReiniciar = document.getElementById('reiniciar');
const selectNivel = document.getElementById('nivel');
const instrucciones = document.getElementById('instrucciones');
const mensaje = document.getElementById('mensaje');
const textoIntentos = document.getElementById('intentos');
const historial = document.getElementById('historial');
const record = document.getElementById('record');

let juego;

function claveRecord(nivel) {
  return `record-adivina-${nivel}`;
}

function mostrarRecord() {
  const mejor = localStorage.getItem(claveRecord(juego.nivel));
  record.textContent = mejor ? `🏆 Tu récord en ${juego.nivel}: ${mejor} intentos` : '';
}

function nuevoJuego() {
  juego = crearJuego(selectNivel.value);
  instrucciones.textContent = `La computadora ha generado un número entre 1 y ${juego.maximo}. ¡Adivínalo!`;
  mensaje.textContent = '';
  mensaje.className = '';
  historial.innerHTML = '';
  inputNumero.value = '';
  inputNumero.max = juego.maximo;
  inputNumero.disabled = false;
  botonAdivinar.disabled = false;
  actualizarIntentos();
  mostrarRecord();
  inputNumero.focus();
}

function actualizarIntentos() {
  textoIntentos.textContent = `Intentos restantes: ${juego.intentosRestantes} de ${NIVELES[juego.nivel].intentos}`;
}

function agregarAlHistorial(numero, resultado) {
  const chip = document.createElement('span');
  chip.className = `chip ${resultado}`;
  const flecha = resultado === 'alto' ? '↑' : resultado === 'bajo' ? '↓' : '✓';
  chip.textContent = `${numero} ${flecha}`;
  historial.appendChild(chip);
}

function terminar() {
  inputNumero.disabled = true;
  botonAdivinar.disabled = true;
}

function jugar() {
  const numeroJugador = parseInt(inputNumero.value);
  const resultado = intentar(juego, numeroJugador);

  switch (resultado) {
    case 'invalido':
      mensaje.textContent = `Por favor, ingresa un número válido entre 1 y ${juego.maximo}.`;
      mensaje.className = 'aviso';
      break;
    case 'repetido':
      mensaje.textContent = `Ya probaste el ${numeroJugador}, intenta con otro.`;
      mensaje.className = 'aviso';
      break;
    case 'ganaste': {
      const usados = juego.historial.length;
      mensaje.textContent = `¡Felicidades! ¡Adivinaste el número ${juego.numeroSecreto} en ${usados} intentos!`;
      mensaje.className = 'ganaste';
      agregarAlHistorial(numeroJugador, 'ganaste');
      const anterior = Number(localStorage.getItem(claveRecord(juego.nivel)));
      if (!anterior || usados < anterior) {
        localStorage.setItem(claveRecord(juego.nivel), usados);
      }
      mostrarRecord();
      terminar();
      break;
    }
    case 'perdiste':
      mensaje.textContent = `😢 Se acabaron los intentos. El número era ${juego.numeroSecreto}.`;
      mensaje.className = 'perdiste';
      agregarAlHistorial(numeroJugador, numeroJugador < juego.numeroSecreto ? 'alto' : 'bajo');
      terminar();
      break;
    default:
      mensaje.textContent = `${resultado === 'alto' ? 'El número es más alto.' : 'El número es más bajo.'} ${temperatura(juego, numeroJugador)}`;
      mensaje.className = 'pista';
      agregarAlHistorial(numeroJugador, resultado);
  }

  actualizarIntentos();
  inputNumero.value = '';
  inputNumero.focus();
}

botonAdivinar.addEventListener('click', jugar);
inputNumero.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') jugar();
});
botonReiniciar.addEventListener('click', nuevoJuego);
selectNivel.addEventListener('change', nuevoJuego);

nuevoJuego();
