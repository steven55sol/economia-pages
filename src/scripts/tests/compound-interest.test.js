// Tests unitarios para el motor de interés compuesto.
// Se ejecutan con: node --test src/scripts/tests/compound-interest.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { solveCompound } from '../compound-interest.js';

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
