// Configuración y opciones base compartidas para las gráficas de Chart.js.

import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler,
} from 'chart.js';

import { formatCompactMoney } from './finance-utils.js';

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  LineController,
  LineElement,
  PointElement,
  Tooltip,
  Legend,
  Filler
);

export const CHART_COLORS = {
  ink: '#10231c',
  ochre: '#b7791f',
  emerald: '#059669',
  blue: '#0369a1',
  blueSoft: 'rgba(3, 105, 161, 0.55)',
  sky: '#0369a1',
  skySoft: 'rgba(3, 105, 161, 0.35)',
  muted: '#64748b',
  grid: 'rgba(16, 35, 28, 0.08)',
};

const reducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let defaultsApplied = false;

export function applyDefaults() {
  if (defaultsApplied) return;
  Chart.defaults.color = '#475569';
  Chart.defaults.font.family =
    'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif';
  Chart.defaults.font.size = 11;
  Chart.defaults.borderColor = CHART_COLORS.grid;
  defaultsApplied = true;
}

export function tooltipStyle() {
  return {
    backgroundColor: CHART_COLORS.ink,
    titleColor: '#f8fafc',
    bodyColor: '#e2e8f0',
    padding: 10,
    cornerRadius: 8,
    displayColors: false,
    titleFont: { size: 12, weight: '600' },
    bodyFont: { size: 12 },
  };
}

export function axisTitles(xTitle, yTitle) {
  return {
    x: {
      display: Boolean(xTitle),
      text: xTitle,
      color: CHART_COLORS.muted,
      font: { size: 10, weight: '500' },
      padding: { top: 6 },
    },
    y: {
      display: Boolean(yTitle),
      text: yTitle,
      color: CHART_COLORS.muted,
      font: { size: 10, weight: '500' },
      padding: { bottom: 4 },
    },
  };
}

export function baseOptions({ xTitle = '', yTitle = '', tooltipLabel, tooltipTitle }) {
  const titles = axisTitles(xTitle, yTitle);

  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: reducedMotion ? false : { duration: 350 },
    layout: { padding: { top: 8, right: 8, bottom: 0, left: 0 } },
    interaction: { mode: 'index', intersect: false },
    plugins: {
      legend: { display: false },
      tooltip: {
        ...tooltipStyle(),
        callbacks: {
          ...(tooltipTitle ? { title: tooltipTitle } : {}),
          label: tooltipLabel,
        },
      },
    },
    scales: {
      x: {
        grid: { display: false },
        border: { display: false },
        ticks: { color: CHART_COLORS.muted, font: { size: 11 }, maxRotation: 0 },
        title: titles.x,
      },
      y: {
        beginAtZero: true,
        grid: { color: CHART_COLORS.grid },
        border: { display: false },
        ticks: {
          color: CHART_COLORS.muted,
          font: { size: 11 },
          callback: (value) => formatCompactMoney(value),
        },
        title: titles.y,
      },
    },
  };
}

export function resizeCharts(charts) {
  if (!charts) return;
  Object.values(charts).forEach((chart) => chart?.resize());
}

export { Chart };
