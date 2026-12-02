// Tests unitarios para el motor de anualidades.
// Se ejecutan con: node --test src/scripts/tests/annuity.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solveAnnuity } from '../annuity.js';

function assertApprox(actual, expected, label = '', digits = 2) {
  const factor = 10 ** digits;
  const ok =
    Math.round(actual * factor) / factor === Math.round(expected * factor) / factor;
  assert.ok(ok, `${label}: esperado ≈ ${expected}, obtenido ${actual}`);
}

describe('solveAnnuity – Anualidades', () => {
  // Ejercicio 1: 8 pagos trimestrales de $150, el primero hoy, 6% anual trimestral (i = 1,5%).
  // C = 150 + 150 × [1 − 1,015^−7] ÷ 0,015 ≈ 1.139,73
  it('Ej 1: valor actual de una anualidad anticipada', () => {
    const result = solveAnnuity({
      target: 'C',
      R: 150,
      i: 1.5,
      n: 8,
      timing: 'anticipada',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 1139.73, 'C', 2);
    assertApprox(result.values.totalPaid, 1200, 'total pagado', 2);
  });

  // Ejercicio 2: 12 depósitos mensuales de $200 al inicio del mes, 12% anual mensual (i = 1%).
  // M = 200 × [(1,01)^12 − 1] ÷ 0,01 × 1,01 ≈ 2.561,87
  it('Ej 2: monto acumulado de una anualidad anticipada', () => {
    const result = solveAnnuity({
      target: 'M',
      R: 200,
      i: 1,
      n: 12,
      timing: 'anticipada',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.M, 2561.87, 'M', 2);
  });

  it('calcula una anualidad vencida y su equivalencia con el monto', () => {
    const result = solveAnnuity({
      target: 'C',
      R: 1000,
      i: 2,
      n: 6,
      timing: 'vencida',
    });
    assert.equal(result.ok, true);
    // C = 1000 × [1 − 1,02^−6] ÷ 0,02 ≈ 5.601,43
    assertApprox(result.values.C, 5601.43, 'C', 2);
    // El monto debe cumplir M = C × (1 + i)^n.
    assertApprox(result.values.M, result.values.C * Math.pow(1.02, 6), 'M', 6);
  });

  it('admite tasa cero y devuelve la suma de los pagos', () => {
    const result = solveAnnuity({
      target: 'M',
      R: 500,
      i: 0,
      n: 4,
      timing: 'vencida',
    });
    assert.equal(result.ok, true);
    assert.equal(result.values.M, 2000);
  });

  // Ejercicio 34: 24 depósitos mensuales vencidos de $300 al 9% nominal anual
  // capitalizable mensual (i = 0,75% mensual).
  // M = 300 × [(1,0075)^24 − 1] ÷ 0,0075 ≈ 7.856,54; interés ≈ 656,54.
  it('Ej 34: monto acumulado de una anualidad cierta vencida', () => {
    const result = solveAnnuity({
      target: 'M',
      R: 300,
      i: 0.75,
      n: 24,
      timing: 'vencida',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.M, 7856.54, 'M', 2);
    assertApprox(result.values.totalPaid, 7200, 'total depositado', 2);
    assertApprox(result.values.interest, 656.54, 'interés', 2);
  });

  // Ejercicio 35: auto de $18.000 con 20% de enganche; saldo C = 14.400 a 36
  // mensualidades vencidas al 12% nominal anual capitalizable mensual (i = 1%).
  // R = 14.400 × 0,01 ÷ [1 − 1,01^−36] ≈ 478,29; interés total ≈ 2.818,30.
  it('Ej 35: cuota de un crédito a partir del valor actual', () => {
    const result = solveAnnuity({
      target: 'R',
      C: 14400,
      i: 1,
      n: 36,
      timing: 'vencida',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.R, 478.29, 'R', 2);
    assertApprox(result.values.C, 14400, 'C', 2);
    assertApprox(result.values.totalPaid, 17218.3, 'total pagado', 2);
    assertApprox(result.values.interest, 2818.3, 'interés total', 2);
  });

  it('devuelve error cuando faltan datos válidos', () => {
    const result = solveAnnuity({ target: 'C', R: 0, i: -1, n: 0 });
    assert.equal(result.ok, false);
    assert.ok(result.errors.R, 'Debe reportar error en R');
    assert.ok(result.errors.i, 'Debe reportar error en i');
    assert.ok(result.errors.n, 'Debe reportar error en n');
  });
});
