export const annuityExercises = [
  {
    id: 'ejercicio-1',
    title: 'Ejercicio 1',
    statement:
      'Una tienda ofrece una computadora portátil a crédito mediante 8 pagos trimestrales iguales de $150 cada uno, realizando el primer pago de inmediato (el día de la compra). Si la tienda cobra una tasa de interés del 6% anual compuesto trimestralmente, ¿cuál es el precio de contado de la computadora?',
    note: 'El 6% anual compuesto trimestralmente equivale a 1,5% por trimestre (6% ÷ 4). Como el primer pago se hace el día de la compra, la anualidad es anticipada: C = R + R × [1 − (1 + i)^−7] ÷ i.',
    target: 'C',
    yearDays: 360,
    currency: 'USD',
    data: {
      R: 150,
      i: 1.5,
      n: 8,
      timing: 'anticipada',
    },
  },
  {
    id: 'ejercicio-2',
    title: 'Ejercicio 2',
    statement:
      'Una persona deposita $200 al inicio de cada mes en una cuenta de ahorros que paga el 12% anual compuesto mensualmente. ¿Cuánto dinero tendrá acumulado al cabo de 1 año?',
    note: 'El 12% anual compuesto mensualmente equivale a 1% por mes (12% ÷ 12). Son 12 depósitos anticipados: M = R × [(1 + i)^12 − 1] ÷ i × (1 + i).',
    target: 'M',
    yearDays: 360,
    currency: 'USD',
    data: {
      R: 200,
      i: 1,
      n: 12,
      timing: 'anticipada',
    },
  },
];
