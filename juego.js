// Lógica del juego (sin nada del DOM)

export const NIVELES = {
  'fácil': { maximo: 50, intentos: 10 },
  normal: { maximo: 100, intentos: 7 },
  'difícil': { maximo: 200, intentos: 6 }
};

export function crearJuego(nivel = 'normal') {
  const { maximo, intentos } = NIVELES[nivel];
  return {
    nivel,
    maximo,
    numeroSecreto: Math.floor(Math.random() * maximo) + 1,
    intentosRestantes: intentos,
    historial: [],
    terminado: false
  };
}

// Regresa: 'invalido', 'repetido', 'alto', 'bajo', 'ganaste' o 'perdiste'
export function intentar(juego, numero) {
  if (juego.terminado) return 'terminado';
  if (isNaN(numero) || numero < 1 || numero > juego.maximo) return 'invalido';
  if (juego.historial.includes(numero)) return 'repetido';

  juego.historial.push(numero);
  juego.intentosRestantes--;

  if (numero === juego.numeroSecreto) {
    juego.terminado = true;
    return 'ganaste';
  }
  if (juego.intentosRestantes === 0) {
    juego.terminado = true;
    return 'perdiste';
  }
  return numero < juego.numeroSecreto ? 'alto' : 'bajo';
}

// Una pista extra según qué tan cerca estás
export function temperatura(juego, numero) {
  const distancia = Math.abs(numero - juego.numeroSecreto);
  const porcentaje = distancia / juego.maximo;
  if (porcentaje <= 0.05) return '🔥 ¡Muy caliente!';
  if (porcentaje <= 0.15) return '♨️ Caliente';
  if (porcentaje <= 0.3) return '🌤️ Tibio';
  return '🧊 Frío';
}
