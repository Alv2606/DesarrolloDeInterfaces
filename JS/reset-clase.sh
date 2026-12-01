#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
#  🕵️  reset-clase.sh — Deja el proyecto en estado INICIAL (rojo)
#
#  Uso:
#    bash reset-clase.sh           # deja TODOS los esqueletos
#    bash reset-clase.sh agente    # resetea solo agente.js
#
#  Útil si durante la clase necesitas volver atrás porque algo
#  se ha desconfigurado, o si quieres repetir un bloque.
# ═══════════════════════════════════════════════════════════════
set -euo pipefail

cd "$(dirname "$0")"

# ── Esqueletos (el estado que ven los alumnos) ────────────────

esqueleto_agente() {
  cat > agente.js <<'EOF'
// 🕵️ Aquí nacerá el AGENTE RESPUESTA RÁPIDA
//
// 📋 EXPEDIENTE DE LA MISIÓN:
//   Código de misión:   La20SLo10N
//   Código de agente:   RespLAyLO
//   Respuesta válida:   'SOS-enviada'
//   Respuesta inválida: 'SOS-bloqueada'
//
// 🔍 Lee los tests en mision.test.js: ahí está todo el expediente.

/**
 * Transmite un mensaje de socorro al Centro de Operaciones.
 * @param {string} [codigo]       Código de misión
 * @param {string} [nombreClave]  Nombre en clave del agente
 * @returns {string}
 */
function enviarSOS(codigo, nombreClave) {
  // TODO: Implementar
}

// module.exports = { enviarSOS };
EOF
}

esqueleto_calculadora() {
  cat > calculadora.js <<'EOF'
// 🧮 Calculadora — Los alumnos implementan cada función
// Recuerda: primero el test (ya está escrito), ahora el código

function suma(a, b) {
  // TODO: Implementar
}

function resta(a, b) {
  // TODO: Implementar
}

function divide(a, b) {
  // TODO: Implementar
  // ⚠️ ¡No olvidéis lanzar error si el divisor es 0!
}

function multiplica(a, b) {
  // TODO: Implementar
}

module.exports = { suma, resta, divide, multiplica };
EOF
}

esqueleto_validador() {
  cat > validador-email.js <<'EOF'
// 📧 Validador de Emails — TDD nivel medio

/**
 * Valida si un email tiene formato correcto.
 * @param {string} email
 * @returns {boolean}
 * @throws {Error} Si está vacío o no es un string
 */
function validarEmail(email) {
  // TODO: Implementar
  // 1. ¿Y si es undefined o vacío?  → throw
  // 2. ¿Y si no es un string?       → throw
  // 3. Quita espacios con .trim()
  // 4. Valida el formato con una regex
}

module.exports = { validarEmail };
EOF
}

esqueleto_reto() {
  cat > reto.js <<'EOF'
// 🎮 RETO FINAL: FizzBuzz

/**
 * Devuelve "Fizz", "Buzz", "FizzBuzz" o el número como string.
 * @param {number} n
 * @returns {string}
 * @throws {Error} Si n no es un entero positivo
 */
function fizzBuzz(n) {
  // TODO: Implementar
  // - Divisible por 3 y 5 → "FizzBuzz"  ⚠️ ¡ESTE PRIMERO!
  // - Divisible por 3     → "Fizz"
  // - Divisible por 5     → "Buzz"
  // - Ninguno             → el número como STRING
}

module.exports = { fizzBuzz };
EOF
}

# ── Aplicar ───────────────────────────────────────────────────

case "${1:-todos}" in
  agente)      esqueleto_agente;      echo "✅ agente.js restaurado" ;;
  calculadora) esqueleto_calculadora; echo "✅ calculadora.js restaurado" ;;
  validador)   esqueleto_validador;   echo "✅ validador-email.js restaurado" ;;
  reto)        esqueleto_reto;        echo "✅ reto.js restaurado" ;;
  todos)
    esqueleto_agente
    esqueleto_calculadora
    esqueleto_validador
    esqueleto_reto
    echo "✅ Todos los esqueletos restaurados"
    ;;
  *)
    echo "Uso: bash reset-clase.sh [agente|calculadora|validador|reto|todos]"
    exit 1
    ;;
esac

echo
echo "▶ Ejecutando npm test para comprobar el estado..."
npm test 2>&1 | grep -E "^Tests:" || true
echo
echo "🔴 Los tests deben FALLAR: es el estado inicial correcto."
