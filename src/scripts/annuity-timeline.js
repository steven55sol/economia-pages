// Diagrama de flujos de una anualidad: pagos periódicos (R) y el valor
// equivalente en el extremo correspondiente (C hoy o M al final).
// Se dibuja como SVG para no depender de librerías de gráficos.

import { formatMoney } from './finance-utils.js';

const COLORS = {
  payment: '#b7791f',
  value: '#0369a1',
  ink: '#10231c',
  muted: '#64748b',
  line: '#cbd5e1',
};

function escapeXml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const timingText = (timing) =>
  timing === 'anticipada'
    ? 'anticipados (al inicio de cada período)'
    : 'vencidos (al final de cada período)';

export function buildAnnuityTimelineSvg(model) {
  if (!model || !(Number(model.n) >= 1)) return '';

  const n = Math.round(model.n);
  const timing = model.timing === 'anticipada' ? 'anticipada' : 'vencida';
  const target =
    model.target === 'M' ? 'M' : model.target === 'R' ? 'R' : 'C';
  const R = Number(model.R);
  const C = Number(model.C);
  const M = Number(model.M);

  const width = 1000;
  const height = 300;
  const xStart = 64;
  const xEnd = 926;
  const axisY = 170;

  const xFor = (period) => xStart + (period / n) * (xEnd - xStart);

  // Etiquetas de período: como máximo unas 13 para no saturar el eje.
  const step = Math.max(1, Math.ceil(n / 12));
  const labelPeriods = [];
  for (let k = 0; k <= n; k += step) labelPeriods.push(k);
  if (labelPeriods[labelPeriods.length - 1] !== n) labelPeriods.push(n);

  const tickMarks = labelPeriods
    .map((k) => {
      const x = xFor(k).toFixed(1);
      return `<line x1="${x}" y1="${axisY - 5}" x2="${x}" y2="${
        axisY + 5
      }" stroke="${COLORS.line}" stroke-width="1" />`;
    })
    .join('');

  const tickLabels = labelPeriods
    .map((k) => {
      const x = xFor(k).toFixed(1);
      return `<text x="${x}" y="${
        axisY + 92
      }" text-anchor="middle" font-size="10" fill="${COLORS.muted}">${k}</text>`;
    })
    .join('');

  // Pagos: vencidos al final de cada período (1…n) y anticipados al inicio (0…n−1).
  const firstPayment = timing === 'anticipada' ? 0 : 1;
  const lastPayment = timing === 'anticipada' ? n - 1 : n;
  const paymentArrows = [];
  const paymentDots = [];

  for (let k = firstPayment; k <= lastPayment; k += 1) {
    const x = xFor(k).toFixed(1);
    paymentArrows.push(
      `<line data-payment-arrow x1="${x}" y1="${axisY + 8}" x2="${x}" y2="${
        axisY + 72
      }" stroke="${COLORS.payment}" stroke-width="1.6" marker-end="url(#an-arrow-pay)" />`
    );
    paymentDots.push(
      `<circle cx="${x}" cy="${axisY}" r="2.6" fill="${COLORS.payment}" />`
    );
  }

  // Valor equivalente: C hoy (target C o R) o M al final (target M).
  const valueAt = target === 'M' ? n : 0;
  const valueX = xFor(valueAt);
  const valueAmount = target === 'M' ? M : C;
  const valueCaption =
    target === 'M'
      ? 'Monto acumulado (M)'
      : target === 'R'
        ? 'Valor a financiar (C)'
        : 'Valor actual (C)';
  const labelAnchor =
    valueAt === 0 ? 'start' : valueAt === n ? 'end' : 'middle';
  const labelX =
    valueAt === 0 ? valueX - 6 : valueAt === n ? valueX + 6 : valueX;

  const valueArrow = `
    <line x1="${valueX.toFixed(1)}" y1="${axisY - 24}" x2="${valueX.toFixed(
      1
    )}" y2="${axisY - 78}" stroke="${COLORS.value}" stroke-width="1.8" marker-end="url(#an-arrow-value)" />
    <circle cx="${valueX.toFixed(1)}" cy="${axisY}" r="4" fill="${COLORS.value}" stroke="#ffffff" stroke-width="1.5" />
    <text x="${labelX.toFixed(1)}" y="${
      axisY - 88
    }" text-anchor="${labelAnchor}" font-size="13" font-weight="700" fill="${
      COLORS.ink
    }">${escapeXml(
      target === 'M' ? `M = ${formatMoney(M)}` : `C = ${formatMoney(C)}`
    )}</text>
    <text x="${labelX.toFixed(1)}" y="${
      axisY - 104
    }" text-anchor="${labelAnchor}" font-size="10.5" fill="${
      COLORS.muted
    }">${escapeXml(valueCaption)}</text>
  `;

  const legend = `
    <g font-size="11" fill="${COLORS.muted}">
      <line x1="64" y1="20" x2="64" y2="36" stroke="${COLORS.payment}" stroke-width="1.8" marker-end="url(#an-arrow-pay)" />
      <text x="74" y="34">Pagos (R)</text>
      <line x1="170" y1="38" x2="170" y2="22" stroke="${COLORS.value}" stroke-width="1.8" marker-end="url(#an-arrow-value)" />
      <text x="180" y="34">Valor equivalente (C o M)</text>
    </g>
  `;

  const ariaLabel = escapeXml(
    `Diagrama de flujos de una anualidad ${timing} de ${n} pagos de ${formatMoney(
      R
    )}`
  );

  return `
    <svg viewBox="0 0 ${width} ${height}" class="block h-auto w-full min-w-[680px]" role="img" aria-label="${ariaLabel}">
      <defs>
        <marker id="an-arrow-pay" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="${COLORS.payment}" />
        </marker>
        <marker id="an-arrow-value" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="${COLORS.value}" />
        </marker>
      </defs>

      ${legend}

      <line x1="${xStart - 20}" y1="${axisY}" x2="${
        xEnd + 22
      }" y2="${axisY}" stroke="${COLORS.line}" stroke-width="1.6" />
      <path d="M ${xEnd + 22} ${axisY} l -10 -4.5 v 9 z" fill="${
        COLORS.line
      }" />

      ${tickMarks}
      ${paymentDots.join('')}
      ${paymentArrows.join('')}
      ${valueArrow}
      ${tickLabels}

      <text x="${width / 2}" y="${
        height - 12
      }" text-anchor="middle" font-size="11.5" fill="${COLORS.muted}">${escapeXml(
        `${n} pagos de ${formatMoney(R)} · ${timingText(timing)}`
      )}</text>
    </svg>
  `;
}

export function renderAnnuityTimeline(container, model) {
  if (!container) return;

  const svg = buildAnnuityTimelineSvg(model);

  if (!svg) {
    container.innerHTML = `
      <div class="flex h-48 items-center justify-center rounded-xl border border-dashed border-slate-200 bg-slate-50 px-6 text-center text-sm text-slate-500">
        Calculá la anualidad para ver el diagrama de flujos.
      </div>
    `;
    return;
  }

  container.innerHTML = `<div class="overflow-x-auto">${svg}</div>`;
}
