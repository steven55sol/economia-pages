// Motor de anualidades simples (cuotas iguales y tasa periódica constante).
// Una anualidad es "vencida" si los pagos van al final de cada período y
// "anticipada" si van al inicio.

import { formatMoney, formatNumber, parseNumber } from './finance-utils.js';

export const ANNUITY_TIMING = {
  vencida: {
    label: 'vencida',
    description: 'Los pagos se hacen al final de cada período.',
  },
  anticipada: {
    label: 'anticipada',
    description: 'Los pagos se hacen al inicio de cada período.',
  },
};

export const ANNUITY_TARGETS = {
  C: { label: 'Valor actual', description: 'Precio de contado o valor hoy.' },
  M: { label: 'Monto acumulado', description: 'Saldo al final del último período.' },
  R: {
    label: 'Pago periódico',
    description: 'Cuota que amortiza un valor actual (crédito o financiamiento).',
  },
};

// Factor de anualidad vencida para el valor actual: [1 − (1 + i)^−n] ÷ i.
export function presentFactor(rate, periods) {
  if (rate === 0) return periods;
  return (1 - Math.pow(1 + rate, -periods)) / rate;
}

// Factor de anualidad vencida para el monto: [(1 + i)^n − 1] ÷ i.
export function futureFactor(rate, periods) {
  if (rate === 0) return periods;
  return (Math.pow(1 + rate, periods) - 1) / rate;
}

function buildTable({ target, R, rate, periods, timing }) {
  const rows = [];

  for (let k = 1; k <= periods; k += 1) {
    const moment = timing === 'anticipada' ? k - 1 : k;
    const exponent = target === 'M' ? periods - moment : -moment;
    const factor = Math.pow(1 + rate, exponent);

    rows.push([
      String(k),
      moment === 0 ? 'Hoy (inicio)' : `Período ${moment}`,
      formatNumber(factor, 8),
      formatMoney(R * factor),
    ]);
  }

  return {
    columns: ['Pago n.º', 'Momento del pago', 'Factor de traslado', 'Valor equivalente'],
    rows,
  };
}

export function solveAnnuity(input = {}) {
  const target = input.target === 'M' ? 'M' : input.target === 'R' ? 'R' : 'C';
  const timing = input.timing === 'anticipada' ? 'anticipada' : 'vencida';
  const parsedR = parseNumber(input.R);
  const parsedC = parseNumber(input.C);
  const i = parseNumber(input.i);
  const nRaw = parseNumber(input.n);
  const n = Number.isFinite(nRaw) ? Math.round(nRaw) : null;

  const errors = {};

  // Cuando se busca la cuota (target R), el dato conocido es el valor actual C;
  // cuando se busca C o M, el dato conocido es el pago R.
  if (target === 'R') {
    if (!(Number.isFinite(parsedC) && parsedC > 0)) {
      errors.C = 'Ingresá un valor actual mayor que cero.';
    }
  } else if (!(Number.isFinite(parsedR) && parsedR > 0)) {
    errors.R = 'Ingresá un pago mayor que cero.';
  }
  if (!(Number.isFinite(i) && i >= 0)) {
    errors.i = 'Ingresá una tasa periódica válida (0 o mayor).';
  }
  if (!(Number.isFinite(n) && n >= 1)) {
    errors.n = 'Ingresá una cantidad de pagos entera, mayor o igual a 1.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors, target, timing };
  }

  const rate = i / 100;
  const anticipationFactor = timing === 'anticipada' ? 1 + rate : 1;
  const factorC = presentFactor(rate, n) * anticipationFactor;
  const factorM = futureFactor(rate, n) * anticipationFactor;

  const C = target === 'R' ? parsedC : parsedR * factorC;
  const R = target === 'R' ? C / factorC : parsedR;
  const M = R * factorM;
  const totalPaid = R * n;
  const value = target === 'C' ? C : target === 'M' ? M : R;
  const interest = target === 'M' ? M - totalPaid : totalPaid - C;

  const rateText = `${formatNumber(i, 6)}%`;
  let formulaText;

  if (target === 'R') {
    const divisor = `[1 − (1 + ${formatNumber(rate, 8)})^−${n}]${
      timing === 'anticipada' ? ` × (1 + ${formatNumber(rate, 8)})` : ''
    }`;
    formulaText = `R = C × i ÷ ${divisor} = ${formatMoney(C)} × ${formatNumber(
      rate,
      8
    )} ÷ ${divisor} = ${formatMoney(R)}`;
  } else if (target === 'C') {
    formulaText =
      timing === 'anticipada'
        ? `C = R + R × [1 − (1 + i)^−(n − 1)] ÷ i = ${formatMoney(R)} + ${formatMoney(
            R
          )} × [1 − (1 + ${formatNumber(rate, 8)})^−${n - 1}] ÷ ${formatNumber(
            rate,
            8
          )} = ${formatMoney(C)}`
        : `C = R × [1 − (1 + i)^−n] ÷ i = ${formatMoney(R)} × [1 − (1 + ${formatNumber(
            rate,
            8
          )})^−${n}] ÷ ${formatNumber(rate, 8)} = ${formatMoney(C)}`;
  } else {
    formulaText =
      timing === 'anticipada'
        ? `M = R × [(1 + i)^n − 1] ÷ i × (1 + i) = ${formatMoney(
            R
          )} × [(1 + ${formatNumber(rate, 8)})^${n} − 1] ÷ ${formatNumber(
            rate,
            8
          )} × (1 + ${formatNumber(rate, 8)}) = ${formatMoney(M)}`
        : `M = R × [(1 + i)^n − 1] ÷ i = ${formatMoney(R)} × [(1 + ${formatNumber(
            rate,
            8
          )})^${n} − 1] ÷ ${formatNumber(rate, 8)} = ${formatMoney(M)}`;
  }

  const steps = [
    `Tasa periódica: i = ${rateText} por período.`,
    `Cantidad de pagos: n = ${n} (anualidad ${ANNUITY_TIMING[timing].label}).`,
  ];

  if (target === 'R') {
    steps.push(
      `Valor a financiar: $$ C = ${formatMoney(C)} $$.`,
      `$$ ${formulaText} $$`,
      `Total pagado: $$ ${formatMoney(R)} × ${n} = ${formatMoney(totalPaid)} $$.`,
      `Interés total: $$ ${formatMoney(totalPaid)} - ${formatMoney(C)} = ${formatMoney(
        interest
      )} $$.`
    );
  } else {
    steps.push(
      `Total pagado: $$ ${formatMoney(R)} × ${n} = ${formatMoney(totalPaid)} $$.`,
      `$$ ${formulaText} $$`
    );

    if (target === 'C') {
      steps.push(
        `Interés incluido en los pagos: $$ ${formatMoney(totalPaid)} - ${formatMoney(
          C
        )} = ${formatMoney(interest)} $$.`
      );
    } else {
      steps.push(
        `Interés ganado: $$ ${formatMoney(M)} - ${formatMoney(totalPaid)} = ${formatMoney(
          interest
        )} $$.`
      );
    }
  }

  return {
    ok: true,
    target,
    timing,
    R,
    C,
    i,
    n,
    rate,
    values: { C, M, totalPaid, interest, factorC, factorM },
    result: {
      label: ANNUITY_TARGETS[target].label,
      value,
      formatted: formatMoney(value),
      note:
        target === 'C'
          ? `Equivale a ${n} pagos de ${formatMoney(R)} con interés del ${rateText} por período.`
          : target === 'M'
            ? `Saldo al cabo de ${n} períodos con aportes de ${formatMoney(R)} e interés del ${rateText} por período.`
            : `Cuota que amortiza ${formatMoney(C)} en ${n} pagos con interés del ${rateText} por período.`,
    },
    summary: {
      totalPaid,
      interest,
      C,
      M,
    },
    formulaText,
    steps,
    table: buildTable({ target, R, rate, periods: n, timing }),
  };
}
