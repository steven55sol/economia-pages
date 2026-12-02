// Tests del diagrama de flujos de anualidades.
// Se ejecutan con: node --test src/scripts/tests/annuity-timeline.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { buildAnnuityTimelineSvg } from '../annuity-timeline.js';

const count = (svg, marker) => (svg.match(new RegExp(marker, 'g')) || []).length;

describe('buildAnnuityTimelineSvg – diagrama de anualidades', () => {
  // Ejercicio 34: 24 depósitos vencidos; el valor equivalente es M al final.
  it('dibuja un pago por período y el monto al final (vencida, target M)', () => {
    const svg = buildAnnuityTimelineSvg({
      R: 300,
      n: 24,
      timing: 'vencida',
      target: 'M',
      C: 6578.06,
      M: 7856.54,
    });
    assert.ok(svg.includes('role="img"'), 'Debe ser accesible');
    assert.equal(count(svg, 'data-payment-arrow'), 24, 'Un pago por período');
    assert.ok(svg.includes('M = '), 'Debe rotular el monto acumulado');
    assert.ok(svg.includes('24 pagos de'), 'Debe indicar la cantidad de pagos');
    assert.ok(svg.includes('vencidos'), 'Debe indicar pagos vencidos');
  });

  // Ejercicio 35: 36 pagos y valor actual (saldo financiado) al inicio.
  it('ubica los pagos al inicio y muestra el valor actual (anticipada, target R)', () => {
    const svg = buildAnnuityTimelineSvg({
      R: 478.29,
      n: 36,
      timing: 'anticipada',
      target: 'R',
      C: 14400,
      M: 0,
    });
    assert.equal(count(svg, 'data-payment-arrow'), 36, 'Un pago por período');
    assert.ok(svg.includes('C = '), 'Debe rotular el valor actual');
    assert.ok(svg.includes('Valor a financiar (C)'), 'Debe explicar el saldo');
    assert.ok(svg.includes('anticipados'), 'Debe indicar pagos anticipados');
    // El primer pago anticipado cae en el período 0 (borde izquierdo del eje).
    assert.ok(svg.includes('x1="64.0" y1="178"'), 'El primer pago va en el período 0');
  });

  it('devuelve una cadena vacía si no hay datos', () => {
    assert.equal(buildAnnuityTimelineSvg(null), '');
    assert.equal(buildAnnuityTimelineSvg({ n: 0 }), '');
  });
});
