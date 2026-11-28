import {
  CHART_COLORS,
  Chart,
  applyDefaults,
  baseOptions,
  resizeCharts,
} from './chart-base.js';

import {
  TIME_UNITS,
  formatMoney,
  formatNumber,
  yearsToTime,
} from './simple-interest.js';

const { ink: INK, sky: SKY, skySoft: SKY_SOFT, ochre: OCHRE } = CHART_COLORS;

function compositionOptions() {
  return baseOptions({
    yTitle: 'Monto',
    tooltipLabel: (context) => `Monto: ${formatMoney(context.parsed.y)}`,
  });
}

function comparisonOptions() {
  return baseOptions({
    yTitle: 'Descuento',
    tooltipLabel: (context) => `Descuento: ${formatMoney(context.parsed.y)}`,
  });
}

function termOptions() {
  return baseOptions({
    xTitle: 'Tiempo',
    yTitle: 'Descuento',
    tooltipTitle: (items) =>
      `Tiempo: ${items[0].label} ${items[0].chart.$timeUnitLabel ?? ''}`.trim(),
    tooltipLabel: (context) => `Descuento: ${formatMoney(context.parsed.y)}`,
  });
}

function buildComparison(result) {
  const { nominal, discount } = result.summary;
  const rateAnnual = result.conversions.rateAnnual;
  const nYears = result.conversions.nYears;

  if (
    !Number.isFinite(rateAnnual) ||
    rateAnnual <= 0 ||
    !Number.isFinite(nYears) ||
    nYears <= 0
  ) {
    return {
      labels: [],
      values: [],
      currentIndex: 0,
      available: false,
    };
  }

  let commercial;
  let rational;

  if (result.criterion === 'comercial') {
    commercial = discount;
    const equivalentRate = rateAnnual / (1 - rateAnnual * nYears);
    rational = nominal - nominal / (1 + equivalentRate * nYears);
  } else {
    rational = discount;
    const equivalentRate = rateAnnual / (1 + rateAnnual * nYears);
    commercial = nominal * equivalentRate * nYears;
  }

  return {
    labels: ['Comercial', 'Racional'],
    values: [commercial, rational],
    currentIndex: result.criterion === 'comercial' ? 0 : 1,
    available: true,
  };
}

function buildTermData(result) {
  const { nominal } = result.summary;
  const rateAnnual = result.conversions.rateAnnual;
  const nYears = result.conversions.nYears;
  const { timeUnit, yearDays } = result;

  if (
    !Number.isFinite(rateAnnual) ||
    rateAnnual <= 0 ||
    !Number.isFinite(nYears) ||
    nYears <= 0
  ) {
    return {
      labels: [],
      values: [],
      unit: TIME_UNITS[timeUnit].label,
      available: false,
    };
  }

  const intervals = 10;

  let maxYears = Math.max(nYears * 1.5, nYears + 0.25);
  if (result.criterion === 'comercial' && rateAnnual > 0) {
    maxYears = Math.min(maxYears, 0.9 / rateAnnual);
  }

  const labels = [];
  const values = [];

  for (let index = 0; index <= intervals; index += 1) {
    const years = (maxYears * index) / intervals;
    const discount =
      result.criterion === 'comercial'
        ? nominal * rateAnnual * years
        : nominal - nominal / (1 + rateAnnual * years);

    labels.push(formatNumber(yearsToTime(years, timeUnit, yearDays), 2));
    values.push(discount);
  }

  return { labels, values, unit: TIME_UNITS[timeUnit].label, available: true };
}

export function buildDiscountChartData(result) {
  if (!result?.ok) return null;

  return {
    composition: {
      labels: ['Valor efectivo', 'Descuento', 'Valor nominal'],
      values: [
        result.summary.effective,
        result.summary.discount,
        result.summary.nominal,
      ],
      colors: [SKY, OCHRE, INK],
    },
    comparison: buildComparison(result),
    term: buildTermData(result),
  };
}

export function createDiscountCharts({ composition, comparison, term }, result) {
  applyDefaults();

  const charts = {
    composition: new Chart(composition, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [
          {
            data: [],
            backgroundColor: [],
            borderRadius: 4,
            borderSkipped: false,
            maxBarThickness: 72,
          },
        ],
      },
      options: compositionOptions(),
    }),
    comparison: new Chart(comparison, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [
          {
            data: [],
            backgroundColor: [],
            borderRadius: 4,
            borderSkipped: false,
            maxBarThickness: 72,
          },
        ],
      },
      options: comparisonOptions(),
    }),
    term: new Chart(term, {
      type: 'line',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Descuento',
            data: [],
            borderColor: SKY,
            backgroundColor: 'rgba(3, 105, 161, 0.08)',
            fill: true,
            tension: 0,
            borderWidth: 2,
            pointRadius: 3,
            pointHoverRadius: 5,
            pointBackgroundColor: SKY,
            pointBorderColor: '#ffffff',
            pointBorderWidth: 1,
          },
        ],
      },
      options: termOptions(),
    }),
  };

  updateDiscountCharts(charts, result);
  return charts;
}

export function updateDiscountCharts(charts, result) {
  const data = buildDiscountChartData(result);
  if (!data) return;

  charts.composition.data.labels = data.composition.labels;
  charts.composition.data.datasets[0].data = data.composition.values;
  charts.composition.data.datasets[0].backgroundColor =
    data.composition.colors;
  charts.composition.update();

  charts.comparison.data.labels = data.comparison.labels;
  charts.comparison.data.datasets[0].data = data.comparison.values;
  charts.comparison.data.datasets[0].backgroundColor =
    data.comparison.values.map((_, index) =>
      index === data.comparison.currentIndex ? SKY : SKY_SOFT
    );
  charts.comparison.update();

  charts.term.$timeUnitLabel = data.term.unit;
  charts.term.data.labels = data.term.labels;
  charts.term.data.datasets[0].data = data.term.values;
  charts.term.update();}

export const resizeDiscountCharts = resizeCharts;
