const { sumar, restar, esPositivo } = require('./utils');

describe('Utilidades matemáticas', () => {

  // --- Tests para sumar ---
  describe('sumar()', () => {
    test('suma dos números positivos correctamente', () => {
      expect(sumar(2, 3)).toBe(5);
    });

    test('suma un número negativo', () => {
      expect(sumar(-1, 5)).toBe(4);
    });

    test('suma dos ceros', () => {
      expect(sumar(0, 0)).toBe(0);
    });
  });

  // --- Tests para restar ---
  describe('restar()', () => {
    test('resta dos números positivos', () => {
      expect(restar(10, 4)).toBe(6);
    });

    test('restar da resultado negativo', () => {
      expect(restar(3, 7)).toBe(-4);
    });
  });

  // --- Tests para esPositivo ---
  describe('esPositivo()', () => {
    test('retorna true para número positivo', () => {
      expect(esPositivo(5)).toBe(true);
    });

    test('retorna false para cero', () => {
      expect(esPositivo(0)).toBe(false);
    });

    test('retorna false para número negativo', () => {
      expect(esPositivo(-3)).toBe(false);
    });
  });

});
