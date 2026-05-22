/**
 * Módulo de ejemplo: utilidades matemáticas
 * Este archivo simula funciones reales del proyecto.
 */

/**
 * Suma dos números
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function sumar(a, b) {
  return a + b;
}

/**
 * Resta dos números
 * @param {number} a
 * @param {number} b
 * @returns {number}
 */
function restar(a, b) {
  return a - b;
}

/**
 * Verifica si un número es positivo
 * @param {number} n
 * @returns {boolean}
 */
function esPositivo(n) {
  return n > 0;
}

module.exports = { sumar, restar, esPositivo };
