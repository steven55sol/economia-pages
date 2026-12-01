// Convierte las expresiones financieras de texto plano a LaTeX para KaTeX.
//
// Las fórmulas de los motores usan la misma notación que se muestra en la
// interfaz: ×, ÷, ·, −, ⁿ, montos con $ y números con coma decimal. Esta
// función traduce eso a una expresión que KaTeX puede renderizar sin tener
// que duplicar cada fórmula en dos formatos.

// Palabras de varias letras que deben quedar en redonda (siglas financieras).
const UPRIGHT_WORDS = new Set(['VF', 'VP', 'VA', 'VNA', 'VPL']);

// Funciones matemáticas que se escriben con comando propio.
const MATH_FUNCTIONS = new Map([
  ['ln', '\\ln'],
  ['log', '\\log'],
]);

/**
 * Convierte una expresión de texto a LaTeX.
 * @param {string} input
 * @returns {string}
 */
export function formulaToLatex(input) {
  if (typeof input !== 'string') return '';

  let text = input.trim().replace(/[.;]+$/, '');
  text = text.replace(/\s+/g, ' ');
  if (!text) return '';

  // Signos menos tipográficos.
  text = text.replace(/[−–]/g, '-');

  // Superíndices Unicode frecuentes.
  text = text
    .replace(/ⁿ/g, '^{n}')
    .replace(/⁰/g, '^{0}')
    .replace(/¹/g, '^{1}')
    .replace(/²/g, '^{2}')
    .replace(/³/g, '^{3}')
    .replace(/⁴/g, '^{4}')
    .replace(/⁵/g, '^{5}')
    .replace(/⁶/g, '^{6}')
    .replace(/⁷/g, '^{7}')
    .replace(/⁸/g, '^{8}')
    .replace(/⁹/g, '^{9}');

  // Exponentes: ^-(n - 1), ^(1/n) y ^8 / ^n / ^-n.
  text = text.replace(/\^-\(([^)]*)\)/g, '^{-($1)}');
  text = text.replace(/\^\(([^)]*)\)/g, '^{$1}');
  text = text.replace(/\^([+-]?[\dA-Za-z.,]+)/g, '^{$1}');

  // Palabras: las variables de una letra quedan en cursiva; las palabras
  // (anual, meses, períodos…) pasan a modo texto para que no se lean como
  // producto de letras.
  text = text.replace(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]+/g, (word) => {
    if (word.length === 1) return word;

    const lower = word.toLowerCase();
    if (MATH_FUNCTIONS.has(lower)) return MATH_FUNCTIONS.get(lower);
    if (UPRIGHT_WORDS.has(word.toUpperCase())) return `\\mathrm{${word}}`;

    return `\\text{${word}}`;
  });

  // Montos y números: $ → \$, coma decimal → {,} y punto de miles → \,.
  text = text.replace(/\$/g, '\\$');
  text = text.replace(/,/g, '{,}');
  text = text.replace(/(\d)\.(?=\d{3}(\D|$))/g, '$1\\,');

  // Porcentajes y operadores.
  text = text.replace(/%/g, '\\%');
  text = text.replace(/×/g, '\\times ');
  text = text.replace(/÷/g, '\\div ');
  text = text.replace(/·/g, '\\cdot ');

  // Separación entre cálculos de una misma operación.
  text = text.replace(/;/g, ';\\ ');

  return text;
}
