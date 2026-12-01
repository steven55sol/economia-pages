// Tests del conversor de fórmulas de texto plano a LaTeX.
// Se ejecutan con: node --test src/scripts/tests/formula-to-latex.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { formulaToLatex } from '../formula-to-latex.js';

describe('formulaToLatex – fórmulas de los procedimientos', () => {
  it('convierte montos, comas decimales y exponentes', () => {
    const latex = formulaToLatex('M = $1.500,00 · (1 + 0,015)^8');

    assert.ok(latex.includes('\\$1\\,500{,}00'), latex);
    assert.ok(latex.includes('0{,}015'), latex);
    assert.ok(latex.includes('^{8}'), latex);
    assert.ok(latex.includes('\\cdot'), latex);
  });

  it('reconoce logaritmos, palabras y exponentes negativos', () => {
    const logLatex = formulaToLatex('n = ln($4.800,00 / $3.400,00) / ln(1 + 0,012)');
    assert.ok(logLatex.includes('\\ln'), logLatex);
    assert.ok(logLatex.includes('\\$4\\,800{,}00'), logLatex);

    const annuityLatex = formulaToLatex(
      'C = R + R × [1 − (1 + i)^−(n − 1)] ÷ i'
    );
    assert.ok(annuityLatex.includes('\\times'), annuityLatex);
    assert.ok(annuityLatex.includes('\\div'), annuityLatex);
    assert.ok(annuityLatex.includes('^{-(n - 1)}'), annuityLatex);

    const wordLatex = formulaToLatex('i anual = 0,015 por período');
    assert.ok(wordLatex.includes('\\text{anual}'), wordLatex);
    assert.ok(wordLatex.includes('\\text{período}'), wordLatex);
  });

  it('produce LaTeX válido para KaTeX', () => {
    const samples = [
      'M = C · (1 + i)ⁿ',
      'C = $4.800,00 / (1 + 0,012)^12',
      'X · (1,16118414 + 1,09380690) = $25.932,41',
      'C = R + R × [1 − (1 + i)^−(n − 1)] ÷ i',
      '(1 + 0,015)^8 = 1,12649263; M = $1.500,00 · 1,12649263 = $1.689,74',
    ];

    samples.forEach((sample) => {
      const html = katex.renderToString(formulaToLatex(sample), {
        throwOnError: false,
        strict: 'ignore',
        output: 'htmlAndMathml',
      });
      assert.equal(
        html.includes('katex-error'),
        false,
        `KaTeX no pudo renderizar: ${sample}`
      );
    });
  });
});
