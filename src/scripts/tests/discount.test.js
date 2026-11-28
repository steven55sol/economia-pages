// Tests unitarios para el motor de descuento simple.
// Se ejecutan con: node --test src/scripts/tests/discount.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solveDiscount } from '../discount.js';

function assertApprox(actual, expected, label = '', digits = 2) {
  const factor = 10 ** digits;
  const ok =
    Math.round(actual * factor) / factor === Math.round(expected * factor) / factor;
  assert.ok(ok, `${label}: esperado ≈ ${expected}, obtenido ${actual}`);
}

describe('solveDiscount – Descuento Simple', () => {
  // Ejercicio 1: Descuento comercial — $30.000 por 8 meses al 35% anticipado anual.
  // D = M × d × n = 30000 × 0.35 × (8/12) = 7000
  // C = M − D = 30000 − 7000 = 23000
  it('Ej 1: calcula descuento comercial (D)', () => {
    const result = solveDiscount({
      target: 'D',
      criterion: 'comercial',
      yearDays: 360,
      M: 30000,
      D: null,
      C: null,
      rate: 35,
      n: 8,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.D, 7000, 'D', 2);
    assertApprox(result.values.C, 23000, 'C', 2);
  });

  // Ejercicio 2: Descuento racional — $1.100 dentro de 1 año al 10% simple anual.
  // C = M / (1 + i × n) = 1100 / (1 + 0.10 × 1) = 1000
  // D = M − C = 100
  it('Ej 2: calcula valor actual por descuento racional (C)', () => {
    const result = solveDiscount({
      target: 'C',
      criterion: 'racional',
      yearDays: 360,
      M: 1100,
      D: null,
      C: null,
      rate: 10,
      n: 1,
      timeUnit: 'anios',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 1000, 'C racional', 2);
    assertApprox(result.values.D, 100, 'D racional', 2);
  });

  // Verificación cruzada: descuento comercial calculando M desde C + D
  it('Calcula valor nominal (M) desde valor efectivo y descuento comercial', () => {
    // Si C = 23000, D = 7000 → M = C + D = 30000
    const result = solveDiscount({
      target: 'M',
      criterion: 'comercial',
      yearDays: 360,
      M: null,
      D: 7000,
      C: 23000,
      rate: null,
      n: null,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.M, 30000, 'M', 2);
  });

  it('devuelve error cuando faltan campos requeridos', () => {
    const result = solveDiscount({
      target: 'D',
      criterion: 'comercial',
      yearDays: 360,
      M: null,
      D: null,
      C: null,
      rate: null,
      n: null,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, false, 'Debe fallar sin inputs');
    assert.ok(result.errors.M, 'Debe reportar error en M');
    assert.ok(result.errors.rate, 'Debe reportar error en rate');
    assert.ok(result.errors.n, 'Debe reportar error en n');
  });
});
