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
  {
    id: 'ejercicio-3',
    title: 'Ejercicio 3',
    statement:
      'Un estudiante decide ahorrar para comprar una laptop: depositará $300 al final de cada mes durante 2 años (24 depósitos) en una cuenta que paga 9% anual capitalizable mensualmente. Las fechas de inicio y fin están fijadas desde hoy (anualidad cierta). ¿Cuánto tendrá acumulado al final del mes 24 y cuánto ganó de intereses?',
    note: 'Tasa nominal anual del 9% capitalizable mensualmente: i = 9% ÷ 12 = 0,75% por mes. Anualidad cierta y vencida (24 depósitos al final de cada mes). M = R × [(1 + i)^n − 1] ÷ i = $300 × [(1,0075)^24 − 1] ÷ 0,0075 ≈ $7.856,54. Interés ganado = M − 24 × $300 = 7.856,54 − 7.200 = $656,54.',
    target: 'M',
    yearDays: 360,
    currency: 'USD',
    data: {
      R: 300,
      i: 0.75,
      n: 24,
      timing: 'vencida',
    },
  },
  {
    id: 'ejercicio-4',
    title: 'Ejercicio 4',
    statement:
      'Se compra un auto de $18.000. Se paga 20% de enganche el día de la compra y el saldo se financia con 36 mensualidades iguales vencidas, con interés del 12% anual capitalizable mensualmente. Fecha de inicio y fecha final conocidas (anualidad cierta). Calcule la mensualidad R y el interés total que se paga.',
    note: 'Enganche: 20% de $18.000 = $3.600. Saldo a financiar: C = 18.000 − 3.600 = $14.400. Tasa: i = 12% ÷ 12 = 1% mensual. Anualidad cierta y vencida: R = C × i ÷ [1 − (1 + i)^−n] = 14.400 × 0,01 ÷ [1 − (1,01)^−36] ≈ $478,29. Total pagado = 478,29 × 36 ≈ $17.218,30; interés total ≈ $2.818,30.',
    target: 'R',
    yearDays: 360,
    currency: 'USD',
    data: {
      C: 14400,
      i: 1,
      n: 36,
      timing: 'vencida',
    },
  },
];
