// Utilidades compartidas de formato, parseo numérico y fechas financieras.

export const MOVEMENT_TYPES = {
  obligacion: {
    label: 'Obligación',
    side: 'A',
    sideLabel: 'Obligaciones e inversiones',
  },
  inversion: {
    label: 'Inversión',
    side: 'A',
    sideLabel: 'Obligaciones e inversiones',
  },
  pago: {
    label: 'Pago',
    side: 'B',
    sideLabel: 'Pagos y recepciones',
  },
  recepcion: {
    label: 'Recepción',
    side: 'B',
    sideLabel: 'Pagos y recepciones',
  },
};

const numberFormatters = new Map();
const inputFormatters = new Map();

function getNumberFormatter(maximumFractionDigits, minimumFractionDigits = 0) {
  const key = `${minimumFractionDigits}:${maximumFractionDigits}`;

  if (!numberFormatters.has(key)) {
    numberFormatters.set(
      key,
      new Intl.NumberFormat('es-AR', {
        minimumFractionDigits,
        maximumFractionDigits,
        useGrouping: true,
      })
    );
  }

  return numberFormatters.get(key);
}

function getInputFormatter(minimumFractionDigits, maximumFractionDigits) {
  const key = `${minimumFractionDigits}:${maximumFractionDigits}`;

  if (!inputFormatters.has(key)) {
    inputFormatters.set(
      key,
      new Intl.NumberFormat('es-AR', {
        minimumFractionDigits,
        maximumFractionDigits,
        useGrouping: true,
      })
    );
  }

  return inputFormatters.get(key);
}

const plainFormatters = new Map();

function getPlainFormatter(maximumFractionDigits = 6) {
  if (!plainFormatters.has(maximumFractionDigits)) {
    plainFormatters.set(
      maximumFractionDigits,
      new Intl.NumberFormat('es-AR', {
        maximumFractionDigits,
        useGrouping: false,
      })
    );
  }
  return plainFormatters.get(maximumFractionDigits);
}

const moneyFormatter = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'USD',
  currencyDisplay: 'symbol',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const dateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

const shortDateFormatter = new Intl.DateTimeFormat('es-AR', {
  day: '2-digit',
  month: '2-digit',
  year: '2-digit',
  timeZone: 'UTC',
});

export function parseNumber(value) {
  if (typeof value === 'number') return Number.isFinite(value) ? value : NaN;
  if (value === null || value === undefined) return NaN;

  let raw = String(value).trim().replace(/\s/g, '');
  if (!raw) return NaN;

  if (raw.includes(',')) {
    raw = raw.replace(/\./g, '').replace(',', '.');
  } else if (/^\d{1,3}(\.\d{3})+$/.test(raw)) {
    raw = raw.replace(/\./g, '');
  }

  const parsed = Number(raw);
  return Number.isFinite(parsed) ? parsed : NaN;
}

export function normalizeYearDays(value) {
  return Number(value) === 365 ? 365 : 360;
}

export function formatNumber(value, maximumFractionDigits = 2) {
  if (!Number.isFinite(value)) return '—';
  return getNumberFormatter(maximumFractionDigits).format(value);
}

export function formatMoney(value) {
  if (!Number.isFinite(value)) return '—';
  return moneyFormatter.format(value);
}

export function formatMoneyPrecise(value) {
  return formatMoney(value);
}

export function formatPercent(value, maximumFractionDigits = 2) {
  if (!Number.isFinite(value)) return '—';
  return `${formatNumber(value, maximumFractionDigits)}%`;
}

export function formatInputNumber(
  value,
  { minimumFractionDigits = 0, maximumFractionDigits = 6 } = {}
) {
  if (!Number.isFinite(value)) return '';
  return getInputFormatter(minimumFractionDigits, maximumFractionDigits).format(
    value
  );
}

export function formatPlainNumber(value, maximumFractionDigits = 6) {
  if (!Number.isFinite(value)) return '';
  return getPlainFormatter(maximumFractionDigits).format(value);
}

export function formatCompactMoney(value) {
  if (!Number.isFinite(value)) return '—';

  const absolute = Math.abs(value);
  if (absolute >= 1_000_000) return `$${formatNumber(value / 1_000_000, 1)} M`;

  if (absolute >= 1_000) {
    const thousands = value / 1_000;
    return `$${formatNumber(thousands, Math.abs(thousands) >= 10 ? 0 : 1)} k`;
  }

  return `$${formatNumber(value, 0)}`;
}

export function parseDateInput(value) {
  if (!value) return null;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value).trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));

  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }

  return date;
}

export function formatDate(value) {
  const date = value instanceof Date ? value : parseDateInput(value);
  if (!date) return '—';
  return dateFormatter.format(date);
}

export function formatShortDate(value) {
  const date = value instanceof Date ? value : parseDateInput(value);
  if (!date) return '—';
  return shortDateFormatter.format(date);
}

export function dateToIso(date) {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 10);
}

export function daysBetween(from, to) {
  if (!(from instanceof Date) || !(to instanceof Date)) return NaN;
  return (to.getTime() - from.getTime()) / 86_400_000;
}
