// Tests unitarios para el motor de interés compuesto.
// Se ejecutan con: node --test src/scripts/tests/compound-interest.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solveCompound, solveFocalDate } from '../compound-interest.js';

function assertApprox(actual, expected, label = '', digits = 2) {
  const factor = 10 ** digits;
  const ok =
    Math.round(actual * factor) / factor === Math.round(expected * factor) / factor;
  assert.ok(ok, `${label}: esperado ≈ ${expected}, obtenido ${actual}`);
}

describe('solveCompound – Interés Compuesto', () => {
  // Ejercicio 1: Capital para disponer de $13.000 en 7 meses al 13,6% nominal anual capitalizable mensual.
  // i = 0.136 / 12 por mes; n = 7 meses
  // C = M / (1 + i)^n = 13000 / (1 + 0.136/12)^7
  // (1 + 0.136/12)^7 ≈ (1.011333...)^7 ≈ 1.08189...
  // C ≈ 13000 / 1.08189 ≈ 11,960.xx
  it('Ej 1: calcula capital (C) desde monto final', () => {
    const result = solveCompound({
      target: 'C',
      yearDays: 360,
      M: 13000,
      C: null,
      I: null,
      i: 13.6,
      n: 7,
      rateBasis: 'nominal_anual',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    // El capital esperado ≈ 11,957–11,962 según redondeo
    assert.ok(result.values.C > 11900 && result.values.C < 12100, `C ≈ 11960, obtenido ${result.values.C}`);
  });

  // Ejercicio 2: Monto acumulado de $35.000 al 18,6% nominal bimestral en 2 años.
  // m = 6 bimestres/año; i = 0.186 / 6 por bimestre; n = 2 × 6 = 12 bimestres
  // M = 35000 × (1 + 0.186/6)^12
  // (1 + 0.031)^12 ≈ 1.4432...
  // M ≈ 35000 × 1.4432 ≈ 50,512
  it('Ej 2: calcula monto final (M) con capitalización bimestral', () => {
    const result = solveCompound({
      target: 'M',
      yearDays: 360,
      M: null,
      C: 35000,
      I: null,
      i: 18.6,
      n: 2,
      rateBasis: 'nominal_anual',
      frequency: 'bimestral',
      timeUnit: 'anios',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assert.ok(result.values.M > 50000 && result.values.M < 51500, `M ≈ 50512, obtenido ${result.values.M}`);
  });

  // Ejercicio 3: ¿En cuántas semanas se duplica un capital al 11,2% nominal anual capitalizable semanalmente?
  // M = 2C → n_semanas = ln(2) / ln(1 + 0.112/52) ≈ 322.16 semanas
  it('Ej 3: calcula tiempo (n) para duplicar el capital', () => {
    const result = solveCompound({
      target: 'n',
      yearDays: 360,
      M: 2000,
      C: 1000,
      I: null,
      i: 11.2,
      n: null,
      rateBasis: 'nominal_anual',
      frequency: 'semanal',
      timeUnit: 'semanas',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    // ≈ 322.16 semanas (tolerancia ±1)
    assert.ok(result.values.n > 321 && result.values.n < 324, `n ≈ 322.16 semanas, obtenido ${result.values.n}`);
  });

  // Ejercicio 4: préstamo de $78.000 al 24% nominal mensual; pagos de $18.000 a 1½ meses,
  // $30.000 a 4 meses y X a 8 meses. Fecha focal mes 8.
  // X = 78.000(1,02)^8 − 18.000(1,02)^6,5 − 30.000(1,02)^4 ≈ 38.443,84
  it('Ej 4: resuelve la ecuación de valor equivalente mensual', () => {
    const result = solveFocalDate({
      rate: 24,
      rateBasis: 'nominal_anual',
      frequency: 'mensual',
      yearDays: 360,
      focalDate: '2026-08-29',
      movements: [
        { type: 'obligacion', date: '2026-01-01', amount: 78000 },
        { type: 'pago', date: '2026-02-15', amount: 18000 },
        { type: 'pago', date: '2026-05-01', amount: 30000 },
        { type: 'pago', date: '2026-08-29', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 38443.84, 'X', 2);
  });

  // Ejercicio 5: pagos de $30.000 al 12/06 y $45.000 al 10/12; pago único al 05/11.
  // 54% nominal diario (base 360): X = 30.000(1,0015)^146 + 45.000(1,0015)^-35 ≈ 80.038,94
  it('Ej 5: resuelve la ecuación de valor equivalente diaria', () => {
    const result = solveFocalDate({
      rate: 54,
      rateBasis: 'nominal_anual',
      frequency: 'diaria',
      yearDays: 360,
      focalDate: '2026-11-05',
      movements: [
        { type: 'obligacion', date: '2026-06-12', amount: 30000 },
        { type: 'obligacion', date: '2026-12-10', amount: 45000 },
        { type: 'pago', date: '2026-11-05', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 80038.94, 'X', 2);
  });

  // Ejercicio 6: depósito de $25.000 al 0,75% quincenal; dos retiros iguales a los 2 y 6 meses;
  // depósito de $20.000 a los 9 meses; saldo final de $24.894,97 a los 12 meses.
  // Fecha focal al mes 12: X = [25.000(1,0075)^24 + 20.000(1,0075)^6 − 24.894,97] ÷ [(1,0075)^20 + (1,0075)^12]
  it('Ej 6: resuelve dos incógnitas iguales con tasa quincenal', () => {
    const result = solveFocalDate({
      rate: 18,
      rateBasis: 'nominal_anual',
      frequency: 'quincenal',
      yearDays: 360,
      focalDate: '2026-12-27',
      movements: [
        { type: 'inversion', date: '2026-01-01', amount: 25000 },
        { type: 'pago', date: '2026-03-02', amount: null, unknown: true },
        { type: 'pago', date: '2026-06-30', amount: null, unknown: true },
        { type: 'inversion', date: '2026-09-28', amount: 20000 },
        { type: 'pago', date: '2026-12-27', amount: 24894.97 },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 11500, 'X', 1);
    assert.equal(
      result.movements.filter((movement) => movement.unknown).length,
      2,
      'Debe haber dos incógnitas'
    );
  });

  // Ejercicio 23: $1.500 al 1,5% efectivo mensual durante 8 meses.
  // M = 1.500 × (1,015)^8 ≈ 1.689,74
  it('Ej 23: calcula el valor futuro con tasa efectiva mensual', () => {
    const result = solveCompound({
      target: 'M',
      yearDays: 360,
      M: null,
      C: 1500,
      I: null,
      i: 1.5,
      n: 8,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.M, 1689.74, 'M', 2);
  });

  // Ejercicio 24: valor actual de $4.800 a 12 meses al 1,2% mensual.
  // C = 4.800 ÷ (1,012)^12 ≈ 4.159,83
  it('Ej 24: calcula el valor actual con tasa efectiva mensual', () => {
    const result = solveCompound({
      target: 'C',
      yearDays: 360,
      M: 4800,
      C: null,
      I: null,
      i: 1.2,
      n: 12,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 4159.83, 'C', 2);
  });

  // Ejercicio 25: deudas de $2.500 hoy y $1.800 a 4 meses; pago de $2.000 hoy
  // y X a 6 meses. Tasa efectiva mensual del 1,8%. Fecha focal mes 6.
  // X = 2.500(1,018)^6 + 1.800(1,018)^2 − 2.000(1,018)^6 ≈ 2.421,87
  it('Ej 25: resuelve la ecuación de valor con tasa efectiva mensual', () => {
    const result = solveFocalDate({
      rate: 1.8,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      yearDays: 360,
      focalDate: '2026-06-30',
      movements: [
        { type: 'obligacion', date: '2026-01-01', amount: 2500 },
        { type: 'obligacion', date: '2026-05-01', amount: 1800 },
        { type: 'pago', date: '2026-01-01', amount: 2000 },
        { type: 'pago', date: '2026-06-30', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 2421.87, 'X', 2);
  });

  // Ejercicio 26: comparar $3.600 hoy con $4.000 a 9 meses al 1,1% efectivo mensual.
  // C = 4.000 ÷ (1,011)^9 ≈ 3.624,93 (la oferta B supera a A por ≈ 24,93).
  it('Ej 26: calcula el valor actual de una oferta para comparar', () => {
    const result = solveCompound({
      target: 'C',
      yearDays: 360,
      M: 4000,
      C: null,
      I: null,
      i: 1.1,
      n: 9,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.C, 3624.93, 'C', 2);
    assertApprox(result.values.C - 3600, 24.93, 'diferencia', 2);
  });

  // Ejercicio 27: $2.200 se convierten en $2.600 en 10 meses.
  // i = (2.600 ÷ 2.200)^(1/10) − 1 ≈ 0,016846 → 1,6846% mensual.
  it('Ej 27: calcula la tasa efectiva mensual', () => {
    const result = solveCompound({
      target: 'i',
      yearDays: 360,
      M: 2600,
      C: 2200,
      I: null,
      i: null,
      n: 10,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.values.i, 1.6846, 'i', 4);
  });

  // Ejercicio 28: deuda con pagos de $700 a 2 meses, $900 a 5 meses y $1.100 a 8
  // meses; valor equivalente en el mes 8 al 1% efectivo mensual.
  // X = 700(1,01)^6 + 900(1,01)^3 + 1.100 ≈ 2.770,34
  it('Ej 28: calcula el valor equivalente en la fecha focal', () => {
    const result = solveFocalDate({
      rate: 1,
      rateBasis: 'efectiva_periodo',
      frequency: 'mensual',
      yearDays: 360,
      focalDate: '2026-08-29',
      movements: [
        { type: 'obligacion', date: '2026-03-02', amount: 700 },
        { type: 'obligacion', date: '2026-05-31', amount: 900 },
        { type: 'obligacion', date: '2026-08-29', amount: 1100 },
        { type: 'pago', date: '2026-08-29', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 2770.34, 'X', 2);
    const periods = result.movements.map((movement) =>
      Math.round(movement.periods)
    );
    assert.deepEqual(periods, [6, 3, 0, 0]);
    assert.ok(
      result.movements
        .slice(0, 2)
        .every((movement) => movement.direction === 'capitalización'),
      'Los pagos anteriores a la fecha focal se capitalizan hacia adelante'
    );
  });

  // Ejercicio 32: gradiente de mantenimiento 1.000, 1.200, 1.400, 1.600 y 1.800
  // al final de los años 1 a 5, al 10% efectivo anual. Valor actual:
  // 1.000/1,1 + 1.200/1,1² + 1.400/1,1³ + 1.600/1,1⁴ + 1.800/1,1⁵ ≈ 5.163,15
  it('Ej 32: calcula el valor actual de una serie gradiente', () => {
    const result = solveFocalDate({
      rate: 10,
      rateBasis: 'efectiva_anual',
      frequency: 'anual',
      yearDays: 360,
      focalDate: '2026-01-01',
      movements: [
        { type: 'pago', date: '2026-12-27', amount: 1000 },
        { type: 'pago', date: '2027-12-22', amount: 1200 },
        { type: 'pago', date: '2028-12-16', amount: 1400 },
        { type: 'pago', date: '2029-12-11', amount: 1600 },
        { type: 'pago', date: '2030-12-06', amount: 1800 },
        { type: 'inversion', date: '2026-01-01', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 5163.15, 'valor actual', 2);
    const periods = result.movements
      .slice(0, 5)
      .map((movement) => Math.abs(Math.round(movement.periods)));
    assert.deepEqual(periods, [1, 2, 3, 4, 5]);
  });

  // Ejercicio 33: variante del Ej. 32 (equipos informáticos) con los mismos
  // desembolsos 1.000…1.800 al 10% anual: el valor actual vuelve a ser 5.163,15.
  it('Ej 33: valor actual de la variante de equipos informáticos', () => {
    const result = solveFocalDate({
      rate: 10,
      rateBasis: 'efectiva_anual',
      frequency: 'anual',
      yearDays: 360,
      focalDate: '2026-01-01',
      movements: [
        { type: 'pago', date: '2026-12-27', amount: 1000 },
        { type: 'pago', date: '2027-12-22', amount: 1200 },
        { type: 'pago', date: '2028-12-16', amount: 1400 },
        { type: 'pago', date: '2029-12-11', amount: 1600 },
        { type: 'pago', date: '2030-12-06', amount: 1800 },
        { type: 'inversion', date: '2026-01-01', amount: null, unknown: true },
      ],
    });
    assert.equal(result.ok, true, 'Debe resolver sin errores');
    assertApprox(result.summary.unknownAmount, 5163.15, 'valor actual', 2);
  });

  it('devuelve error cuando faltan campos requeridos', () => {
    const result = solveCompound({
      target: 'M',
      yearDays: 360,
      M: null,
      C: null,
      I: null,
      i: null,
      n: null,
      rateBasis: 'nominal_anual',
      frequency: 'mensual',
      timeUnit: 'meses',
    });
    assert.equal(result.ok, false, 'Debe fallar sin inputs');
    assert.ok(result.errors.C, 'Debe reportar error en C');
    assert.ok(result.errors.i, 'Debe reportar error en i');
    assert.ok(result.errors.n, 'Debe reportar error en n');
  });
});
