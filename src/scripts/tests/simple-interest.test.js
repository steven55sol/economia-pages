// Tests unitarios para el motor de interés simple.
// Se ejecutan con: node --test src/scripts/tests/simple-interest.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solveExercise, solveFocalSimple } from '../simple-interest.js';

// Helpers
const approx = (actual, expected, digits = 2) => {
  const factor = 10 ** digits;
  return Math.round(actual * factor) / factor === Math.round(expected * factor) / factor;
};

function assertApprox(actual, expected, label = '', digits = 2) {
  assert.ok(
    approx(actual, expected, digits),
    `${label}: esperado ≈ ${expected}, obtenido ${actual}`
  );
}

describe('solveExercise – Interés Simple', () => {
  // Ejercicio 1: ¿Qué capital produce $3.500 en 18 meses al 7,5% anual?
  // C = I / (i * n) = 3500 / (0.075 * 1.5) = 31.111,11
  it('Ej 1: calcula capital (C) a partir de interés, tasa y tiempo', () => {
    const result = solveExercise({
      target: 'C',
      yearDays: 360,
      I: 3500,
      C: null,
      M: null,
      i: 7.5,
      n: 18,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 31111.11, 'C', 2);
  });

  // Ejercicio 2: ¿En qué tiempo $85.000 produce $35.700 al 21% anual?
  // n = I / (C * i) = 35700 / (85000 * 0.21) = 2 años
  it('Ej 2: calcula tiempo (n) en años', () => {
    const result = solveExercise({
      target: 'n',
      yearDays: 360,
      I: 35700,
      C: 85000,
      M: null,
      i: 21,
      n: null,
      timeUnit: 'anios',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.n, 2, 'n', 4);
  });

  // Ejercicio 3: ¿En cuántos días $65.000 produce $7.000 al 8,25% anual? (base 360)
  // n = I / (C * i_anual) = 7000 / (65000 * 0.0825) = 1.30 años → × 360 = 468.4 días
  it('Ej 3: calcula tiempo (n) en días', () => {
    const result = solveExercise({
      target: 'n',
      yearDays: 360,
      I: 7000,
      C: 65000,
      M: null,
      i: 8.25,
      n: null,
      timeUnit: 'dias',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    // n = I / (C × i_anual) × yearDays = 7000 × 360 / (65000 × 0.0825) ≈ 469.93 días
    assertApprox(result.values.n, 469.93, 'n en días', 0);
  });

  // Ejercicio 4: ¿En cuánto tiempo se duplica un capital al 11,8% simple anual?
  // Para duplicar: I = C → n = C / (C * 0.118) = 1 / 0.118 ≈ 8.47 años
  it('Ej 4: calcula tiempo para duplicar el capital', () => {
    const result = solveExercise({
      target: 'n',
      yearDays: 360,
      I: 1000,
      C: 1000,
      M: null,
      i: 11.8,
      n: null,
      timeUnit: 'anios',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.n, 8.4746, 'n para duplicar', 2);
  });

  // Ejercicio 5: Tasa a la que $17.500 produce $750 en 65 días (base 360)
  // i_anual = I / (C * n_años) = 750 / (17500 * (65/360)) ≈ 0.23776... → 23.78%
  it('Ej 5: calcula tasa (i) anual', () => {
    const result = solveExercise({
      target: 'i',
      yearDays: 360,
      I: 750,
      C: 17500,
      M: null,
      i: null,
      n: 65,
      timeUnit: 'dias',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    // i = I × yearDays / (C × n_días) × 100 = 750 × 360 / (17500 × 65) × 100 ≈ 23.74%
    assertApprox(result.values.i, 23.74, 'i%', 1);
  });

  // Ejercicio 6: Interés de $1.000 al 9,76% anual por 1 año
  // I = C * i * n = 1000 * 0.0976 * 1 = 97.6
  it('Ej 6: calcula interés (I)', () => {
    const result = solveExercise({
      target: 'I',
      yearDays: 360,
      I: null,
      C: 1000,
      M: null,
      i: 9.76,
      n: 1,
      timeUnit: 'anios',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.I, 97.6, 'I', 2);
  });

  // Ejercicio 7: Valor presente de $1.500 al 6% en 9 meses
  // C = M / (1 + i * n) = 1500 / (1 + 0.06 * 0.75) = 1500 / 1.045 ≈ 1435.41
  it('Ej 7: calcula capital desde monto (C = M / (1 + i·n))', () => {
    const result = solveExercise({
      target: 'C',
      yearDays: 360,
      I: null,
      C: null,
      M: 1500,
      i: 6,
      n: 9,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 1435.41, 'C desde M', 2);
  });

  // Ejercicio 11: ¿Cuánto invertir hoy para obtener $5.000 en 10 meses al 2% mensual?
  // C = M / (1 + i_anual × n_años) = 5000 / (1 + 0.24 × 10/12) = 4166.67
  it('Ej 11: calcula el valor presente de $5.000 al 2% mensual', () => {
    const result = solveExercise({
      target: 'C',
      yearDays: 360,
      I: null,
      C: null,
      M: 5000,
      i: 2,
      n: 10,
      timeUnit: 'meses',
      rateType: 'mensual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 4166.67, 'C', 2);
  });

  // Ejercicio 12: deudas de $3.000 hoy y $2.000 a 2 meses; pago de $2.000 hoy y X a 3 meses.
  // Fecha focal mes 3: 3.000(1.06) + 2.000(1.02) = 2.000(1.06) + X → X = 3.100
  it('Ej 12: resuelve la ecuación de valor con fecha focal', () => {
    const result = solveFocalSimple({
      rate: 2,
      rateType: 'mensual',
      yearDays: 360,
      focalDate: '2026-04-01',
      movements: [
        { type: 'obligacion', date: '2026-01-01', amount: 3000 },
        { type: 'obligacion', date: '2026-03-02', amount: 2000 },
        { type: 'pago', date: '2026-01-01', amount: 2000 },
        { type: 'pago', date: '2026-04-01', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 3100, 'X', 2);
  });

  // Ejercicio 29: $110.000 producen $39.875 en 2 años y 5 meses (29 meses).
  // i = 39.875 / (110.000 × 29/12) = 0,15 → 15% anual.
  it('Ej 29: calcula la tasa anual de interés simple', () => {
    const result = solveExercise({
      target: 'i',
      yearDays: 360,
      I: 39875,
      C: 110000,
      M: null,
      i: null,
      n: 29,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.i, 15, 'i', 4);
  });

  // Ejercicio 30: valor presente de $1.500 a 9 meses al 6% simple anual.
  // C = 1.500 / (1 + 0,06 × 9/12) = 1.500 / 1,045 ≈ 1.435,41
  it('Ej 30: calcula el valor presente con interés simple', () => {
    const result = solveExercise({
      target: 'C',
      yearDays: 360,
      I: null,
      C: null,
      M: 1500,
      i: 6,
      n: 9,
      timeUnit: 'meses',
      rateType: 'anual',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 1435.41, 'C', 2);
  });

  // Ejercicio 31: depósitos de $15.000 (15/12) y $10.000 (11/03), retiro de
  // $9.500 (28/01), todo valorado al 09/05 al 12,48% simple anual, base 360.
  // Saldo = 15.000(1 + 0,1248×145/360) + 10.000(1 + 0,1248×59/360)
  //       − 9.500(1 + 0,1248×101/360) ≈ 16.125,91; interés neto ≈ 625,91.
  it('Ej 31: calcula el saldo al 9 de mayo y el interés neto', () => {
    const result = solveFocalSimple({
      rate: 12.48,
      rateType: 'anual',
      yearDays: 360,
      focalDate: '2026-05-09',
      movements: [
        { type: 'inversion', date: '2025-12-15', amount: 15000 },
        { type: 'pago', date: '2026-01-28', amount: 9500 },
        { type: 'inversion', date: '2026-03-11', amount: 10000 },
        { type: 'recepcion', date: '2026-05-09', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 16125.91, 'saldo', 2);
    assertApprox(
      result.summary.unknownAmount - (15000 + 10000 - 9500),
      625.91,
      'interés neto',
      2
    );
    const days = result.movements.map((movement) =>
      Math.round(Math.abs(movement.daysFromFocal))
    );
    assert.deepEqual(days, [145, 101, 59, 0]);
  });

  it('devuelve error cuando faltan campos requeridos', () => {
    const result = solveExercise({
      target: 'I',
      yearDays: 360,
      I: null,
      C: null,
      i: null,
      n: null,
      timeUnit: 'anios',
      rateType: 'anual',
    });
    assert.equal(result.ok, false, 'Debe fallar sin inputs');
    assert.ok(result.errors.C, 'Debe reportar error en C');
    assert.ok(result.errors.i, 'Debe reportar error en i');
    assert.ok(result.errors.n, 'Debe reportar error en n');
  });
});
