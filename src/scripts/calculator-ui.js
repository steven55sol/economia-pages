// Helpers DOM compartidos entre los componentes de calculadoras.

import { formatInputNumber, parseNumber } from './finance-utils.js';
import { renderMathText } from './math-text.js';

export function readFieldValue(field) {
  if (!field) return '';
  return field.dataset.preciseValue ?? field.value;
}

export function setFieldValue(field, value, options) {
  if (!field) return;

  if (value === null || value === undefined || value === '') {
    field.value = '';
    delete field.dataset.preciseValue;
    return;
  }

  const parsed = typeof value === 'number' ? value : parseNumber(value);
  if (Number.isFinite(parsed)) {
    field.value = formatInputNumber(parsed, options);
    field.dataset.preciseValue = String(parsed).replace('.', ',');
    return;
  }

  field.value = String(value);
  delete field.dataset.preciseValue;
}

export function renderTable(container, headers, rows) {
  container.replaceChildren();
  const table = document.createElement('table');
  table.className = 'w-full text-left text-xs';

  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  headers.forEach((header) => {
    const th = document.createElement('th');
    th.className = 'border-b border-slate-200 pb-2 font-semibold text-slate-600';
    th.scope = 'col';
    th.textContent = header;
    headRow.append(th);
  });
  thead.append(headRow);

  const tbody = document.createElement('tbody');
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    row.forEach((cell) => {
      const td = document.createElement('td');
      td.className = 'border-b border-slate-100 py-2 text-slate-600';
      td.textContent = cell;
      tr.append(td);
    });
    tbody.append(tr);
  });

  table.append(thead, tbody);
  container.append(table);
}

export function renderStepsList(container, steps) {
  container.replaceChildren(
    ...steps.map((step) => {
      const item = document.createElement('li');
      // Los pasos pueden incluir fórmulas entre $$…$$ para KaTeX.
      if (typeof step === 'string' && step.includes('$$')) {
        item.innerHTML = renderMathText(step);
      } else {
        item.textContent = step;
      }
      if (typeof step === 'string' && step.startsWith('Resultado:')) {
        item.className = 'font-semibold text-ink';
      }
      return item;
    })
  );
}

export function renderInputSummary(container, rows) {
  container.replaceChildren(
    ...rows.map(([term, description]) => {
      const row = document.createElement('div');
      row.className =
        'flex items-baseline justify-between gap-3 border-b border-slate-100 pb-1.5';
      const dt = document.createElement('dt');
      dt.className = 'shrink-0 text-slate-500';
      dt.textContent = term;
      const dd = document.createElement('dd');
      dd.className = 'text-right font-medium tabular-nums text-ink';
      dd.textContent = description;
      row.append(dt, dd);
      return row;
    })
  );
}

export function updateChartEmptyState(root, showEmpty) {
  root.querySelectorAll('[data-chart-empty]').forEach((element) => {
    element.hidden = !showEmpty;
  });
  root.querySelectorAll('[data-chart-content]').forEach((element) => {
    element.hidden = showEmpty;
  });
}

export function panelIsVisible(root) {
  const panel = root.closest('[data-tab-panel]');
  return !panel || !panel.hidden;
}

export function createErrorManager({
  fields,
  targetBoxes,
  errorElements,
  errorSummary,
  errorList,
}) {
  function clearFieldError(fieldName) {
    const errorElement = errorElements[fieldName];
    if (errorElement) {
      errorElement.textContent = '';
      errorElement.hidden = true;
    }

    const input = fields[fieldName];
    if (input) input.removeAttribute('aria-invalid');

    const box = targetBoxes[fieldName];
    if (box) box.dataset.invalid = 'false';
  }

  function clearErrors() {
    Object.keys(errorElements).forEach(clearFieldError);
    errorSummary.hidden = true;
    errorList.replaceChildren();
  }

  function showErrors(errors) {
    clearErrors();
    const messages = [];

    Object.entries(errors).forEach(([fieldName, message]) => {
      const errorElement = errorElements[fieldName];
      if (errorElement) {
        errorElement.textContent = message;
        errorElement.hidden = false;
      }

      const input = fields[fieldName];
      if (input) input.setAttribute('aria-invalid', 'true');

      const box = targetBoxes[fieldName];
      if (box) box.dataset.invalid = 'true';

      messages.push(message);
    });

    if (messages.length === 0) return;

    errorList.replaceChildren(
      ...messages.map((message) => {
        const item = document.createElement('li');
        item.textContent = message;
        return item;
      })
    );
    errorSummary.hidden = false;

    const firstInvalid = Object.keys(errors).find((fieldName) => fields[fieldName]);
    if (firstInvalid) fields[firstInvalid].focus();
  }

  return { clearFieldError, clearErrors, showErrors };
}
