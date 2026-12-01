// Renderizado de matemática en los textos de los procedimientos.
//
// Los motores escriben las fórmulas entre dobles signos de pesos:
//   "Fórmula: $$M = C · (1 + i)^n$$."
// El texto fuera de los delimitadores se escapa y las fórmulas se renderizan
// con KaTeX, igual que las fórmulas de las páginas de teoría.

import katex from 'katex';
import { formulaToLatex } from './formula-to-latex.js';

const MATH_SEGMENT = /\$\$([\s\S]+?)\$\$/g;

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Renderiza una fórmula suelta con KaTeX.
 * @param {string} formula
 * @param {{ displayMode?: boolean }} [options]
 * @returns {string} HTML
 */
export function renderMath(formula, { displayMode = false } = {}) {
  try {
    return katex.renderToString(formulaToLatex(formula), {
      displayMode,
      throwOnError: false,
      output: 'htmlAndMathml',
      strict: 'ignore',
    });
  } catch {
    return escapeHtml(formula);
  }
}

/**
 * Renderiza un texto que puede contener fórmulas entre $$…$$.
 * @param {string} text
 * @returns {string} HTML
 */
export function renderMathText(text) {
  if (typeof text !== 'string') return '';
  if (!text.includes('$$')) return escapeHtml(text);

  let html = '';
  let lastIndex = 0;

  for (const match of text.matchAll(MATH_SEGMENT)) {
    html += escapeHtml(text.slice(lastIndex, match.index));
    html += renderMath(match[1]);
    lastIndex = match.index + match[0].length;
  }

  html += escapeHtml(text.slice(lastIndex));
  return html;
}

/**
 * Coloca una fórmula completa (sin delimitadores) dentro de un elemento.
 * @param {Element | null} element
 * @param {string} formula
 */
export function setMathBlock(element, formula) {
  if (!element) return;

  if (!formula) {
    element.textContent = '—';
    return;
  }

  element.innerHTML = renderMath(formula);
}
