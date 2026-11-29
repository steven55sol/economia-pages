// Tests de cobertura del mapeo de fórmulas a LaTeX.
// Se ejecutan con: node --test src/scripts/tests/formula-latex.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import { topicContent } from '../../data/topics.js';
import { formulaLatex } from '../../data/formula-latex.js';

// Expresiones descriptivas que se muestran como texto plano a propósito.
const plainTextExpressions = new Set([
  'F_k en el período k',
  'Ingresos (+) · Egresos (−)',
  'período de pago = período de capitalización',
  'G > 0 o g > 0: creciente · G < 0 o g < 0: decreciente',
]);

function collectFormulas() {
  const formulas = [];

  for (const [slug, content] of Object.entries(topicContent)) {
    if (content.formula) formulas.push({ slug, formula: content.formula });
    for (const formula of content.formulas ?? []) formulas.push({ slug, formula });
    for (const type of content.types ?? []) {
      for (const formula of type.formulas ?? []) formulas.push({ slug, formula });
    }
  }

  return formulas;
}

describe('formula-latex – Cobertura de fórmulas', () => {
  it('toda fórmula matemática tiene una traducción a LaTeX', () => {
    const missing = collectFormulas()
      .filter(({ formula }) => !formula.latex)
      .filter(({ formula }) => !(formula.expression in formulaLatex))
      .filter(({ formula }) => !plainTextExpressions.has(formula.expression))
      .map(({ slug, formula }) => `${slug}: ${formula.expression}`);

    assert.deepEqual(missing, [], `Fórmulas sin LaTeX:\n${missing.join('\n')}`);
  });

  it('todas las traducciones son LaTeX válido para KaTeX', () => {
    const errors = [];

    for (const [expression, latex] of Object.entries(formulaLatex)) {
      try {
        katex.renderToString(latex, {
          displayMode: true,
          throwOnError: true,
          strict: 'ignore',
        });
      } catch (error) {
        errors.push(`${expression} → ${error.message}`);
      }
    }

    assert.deepEqual(errors, [], `LaTeX inválido:\n${errors.join('\n')}`);
  });
});
