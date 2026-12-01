export const topicContent = {
  'interes-simple': {
    lead: 'Cada período suma la misma cantidad sobre el capital inicial. Por eso, el monto crece en línea recta.',
    whatIs: [
      'El interés simple es la ganancia que produce un capital durante un tiempo determinado. Se calcula siempre sobre el capital original: los intereses no se suman al capital para generar nuevos intereses.',
      'Por eso, si el capital y la tasa se mantienen, cada período genera exactamente el mismo interés. El monto total crece de forma constante, sin acelerarse.',
    ],
    example: '$1.000 al 10% anual generan $100 de interés cada año.',
    formula: {
      expression: 'I = C · i · n',
      note: 'El interés se calcula una sola vez sobre el capital inicial, sin reinvertir los intereses de períodos anteriores.',
    },
    formulas: [
      {
        title: 'Interés',
        expression: 'I = C · i · n',
        note: 'Multiplicá el capital inicial por la tasa del período y por la cantidad de períodos.',
      },
      {
        title: 'Capital',
        expression: 'C = I ÷ (i · n)',
        note: 'Se despeja del interés. Si se conoce el monto final, se usa C = M ÷ (1 + i · n).',
      },
      {
        title: 'Monto',
        expression: 'M = C · (1 + i · n)',
        note: 'El monto es el capital inicial más los intereses generados durante toda la operación.',
      },
      {
        title: 'Tasa de interés',
        expression: 'i = I ÷ (C · n)',
        note: 'La tasa queda expresada por período. Si el tiempo está en meses, la tasa también será mensual.',
      },
      {
        title: 'Tiempo',
        expression: 'n = I ÷ (C · i)',
        note: 'El tiempo se obtiene en la misma unidad en la que está expresada la tasa de interés.',
      },
    ],
    symbols: [
      {
        symbol: 'I',
        name: 'Interés',
        description: 'La ganancia que produce el capital durante el tiempo indicado.',
      },
      {
        symbol: 'C',
        name: 'Capital inicial',
        description: 'El dinero que se invierte o se presta al comienzo de la operación.',
      },
      {
        symbol: 'M',
        name: 'Monto final',
        description: 'El capital inicial más todos los intereses generados al final de la operación. También se escribe M = C + I.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'El porcentaje que se aplica en cada período, expresado en decimal. Por ejemplo, 10% = 0,10.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'La cantidad de períodos de la operación. La tasa y el tiempo deben expresarse en la misma unidad.',
      },
    ],
    figureLabel: 'El monto crece en línea recta a medida que pasa el tiempo',
    illustration: 'linear',
  },
  'interes-compuesto': {
    lead: 'Los intereses se suman al capital y generan nuevos intereses. Por eso, el monto crece cada vez más rápido.',
    whatIs: [
      'El interés compuesto es la ganancia que produce un capital cuando los intereses de cada período se suman al capital. Así, el nuevo monto también genera intereses en los períodos siguientes.',
      'Este proceso se llama capitalización. A diferencia del interés simple, el monto no crece en línea recta: se acelera con el tiempo, porque cada período se calcula sobre un capital mayor.',
    ],
    example: '$1.000 al 10% anual se convierten en $1.100 al año, $1.210 a los dos años y $1.331 a los tres.',
    formula: {
      expression: 'M = C · (1 + i)ⁿ',
      note: 'Cada período los intereses se incorporan al capital, por eso la tasa se aplica sobre un monto cada vez mayor.',
    },
    formulas: [
      {
        title: 'Monto o valor futuro',
        expression: 'M = C · (1 + i)ⁿ',
        note: 'El capital se multiplica por el factor de capitalización (1 + i) en cada uno de los n períodos.',
      },
      {
        title: 'Capital inicial',
        expression: 'C = M ÷ (1 + i)ⁿ',
        note: 'Es el valor presente: se descuenta el monto final n períodos hacia atrás.',
      },
      {
        title: 'Tasa de interés',
        expression: 'i = (M ÷ C)^(1/n) − 1',
        note: 'Se obtiene a partir de la relación entre el monto final y el capital inicial, para n períodos.',
      },
      {
        title: 'Tiempo',
        expression: 'n = log(M ÷ C) ÷ log(1 + i)',
        note: 'Se despeja con logaritmos. El resultado queda en la misma unidad que la tasa.',
      },
      {
        title: 'Interés generado',
        expression: 'I = M − C = C · [(1 + i)ⁿ − 1]',
        note: 'Es la diferencia entre el monto final y el capital inicial, es decir, la ganancia acumulada.',
      },
    ],
    symbols: [
      {
        symbol: 'M',
        name: 'Monto final',
        description: 'El capital inicial más todos los intereses acumulados al final de la operación. También se escribe M = C + I.',
      },
      {
        symbol: 'C',
        name: 'Capital inicial',
        description: 'El dinero que se invierte o se presta al comienzo de la operación.',
      },
      {
        symbol: 'I',
        name: 'Interés compuesto',
        description: 'La ganancia acumulada durante toda la operación. Es la diferencia entre el monto final y el capital inicial: I = M − C.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés por período',
        description: 'El porcentaje que se aplica en cada período de capitalización, expresado en decimal. Por ejemplo, 10% = 0,10.',
      },
      {
        symbol: 'n',
        name: 'Períodos',
        description: 'La cantidad de períodos de capitalización. Se relaciona con el tiempo en años mediante n = m · t.',
      },
      {
        symbol: 'j',
        name: 'Tasa nominal anual',
        description: 'La tasa anual expresada sin considerar la capitalización. Se divide entre m para obtener la tasa de cada período: j/m.',
      },
      {
        symbol: 'm',
        name: 'Capitalizaciones por año',
        description: 'La cantidad de veces que los intereses se incorporan al capital en un año: 1 anual, 2 semestral, 4 trimestral, 6 bimestral, 12 mensual, 52 semanal o 360/365 diaria.',
      },
      {
        symbol: 'TEA',
        name: 'Tasa efectiva anual',
        description: 'La tasa anual real, que incluye el efecto de capitalizar los intereses m veces por año.',
      },
      {
        symbol: 't',
        name: 'Tiempo en años',
        description: 'La duración de la operación expresada en años. Se usa junto con la tasa nominal: n = m · t.',
      },
    ],
    figureLabel: 'El monto crece de forma acelerada porque los intereses se capitalizan',
    illustration: 'compound',
  },
  'descuento-simple': {
    lead: 'Adelantás el cobro de un documento y recibís menos que su valor nominal. Esa diferencia es el descuento.',
    whatIs: [
      'El descuento simple es la operación con la que se cobra antes del vencimiento un documento que representa una deuda futura, como un pagaré, una letra de cambio o una factura. Quien adelanta el dinero retiene una parte del importe: el descuento. Por eso, el valor que se recibe es menor que el valor nominal del documento.',
      'El valor nominal (M o VN) es lo que el documento vale al vencimiento; el valor efectivo o valor actual (C) es el dinero que se cobra anticipadamente; y el descuento (D) es la diferencia entre ambos, D = M − C. Hay dos criterios: el descuento comercial, que se calcula sobre el valor nominal, y el descuento racional, que se calcula sobre el valor efectivo.',
    ],
    example:
      'Un pagaré de $10.000 con vencimiento en 6 meses se descuenta al 12% anual. Con descuento comercial: D = 10.000 × 0,12 × 0,5 = $600 y el valor efectivo es $9.400. Con descuento racional: D = $566,04 y el valor actual es $9.433,96.',
    formulas: [
      {
        title: 'Descuento',
        expression: 'D = M · d · n',
        note: 'Criterio comercial: se calcula sobre el valor nominal. También se define como D = M − C.',
      },
      {
        title: 'Valor nominal',
        expression: 'M = C ÷ (1 − d · n)',
        note: 'Criterio comercial. En el criterio racional se usa M = C · (1 + i · n).',
      },
      {
        title: 'Valor presente',
        expression: 'C = M · (1 − d · n)',
        note: 'Criterio comercial. En el criterio racional se usa C = M ÷ (1 + i · n).',
      },
      {
        title: 'Tasa de descuento',
        expression: 'd = D ÷ (M · n)',
        note: 'Queda expresada en la misma unidad de tiempo que n. Si n está en meses, d es mensual.',
      },
      {
        title: 'Tiempo',
        expression: 'n = D ÷ (M · d)',
        note: 'Es el tiempo que falta hasta el vencimiento. En el criterio racional se usa n = D ÷ (C · i).',
      },
    ],
    symbols: [
      {
        symbol: 'D',
        name: 'Descuento',
        description: 'La diferencia entre el valor nominal y el valor efectivo: D = M − C. Es la retribución de quien adelanta el dinero.',
      },
      {
        symbol: 'M',
        name: 'Valor nominal',
        description: 'El importe que el documento vale al vencimiento. También se escribe VN. Es la base del descuento comercial.',
      },
      {
        symbol: 'C',
        name: 'Valor efectivo o actual',
        description: 'El dinero que se recibe al descontar el documento antes de su vencimiento. También se llama valor líquido o valor presente.',
      },
      {
        symbol: 'd',
        name: 'Tasa de descuento',
        description: 'El porcentaje que se aplica al valor nominal en cada período para calcular el descuento comercial. Por ejemplo, 12% = 0,12.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa que se aplica sobre el valor efectivo en el descuento racional. Representa la rentabilidad de quien adelanta el dinero.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'El tiempo que falta hasta el vencimiento, expresado en la misma unidad que la tasa. Para días se usa base 360 o 365.',
      },
    ],
    figureLabel: 'El valor efectivo es menor que el valor nominal; la diferencia es el descuento',
    illustration: 'discount',
  },
  'ecuaciones-equivalentes': {
    lead: 'Dos tasas son equivalentes cuando, aplicadas al mismo capital y al mismo plazo, producen el mismo monto final.',
    conceptTitle: '¿Qué son las ecuaciones equivalentes?',
    formulaTitle: 'Fórmulas de las ecuaciones equivalentes',
    whatIs: [
      'Una ecuación equivalente es otra forma de escribir la misma relación financiera. Al despejar o convertir una tasa, el resultado debe representar el mismo costo o rendimiento: si cambia el monto final, la ecuación no es equivalente.',
      'En interés simple las tasas equivalentes son proporcionales: se multiplica o divide por la cantidad de períodos del año. En interés compuesto la equivalencia es multiplicativa: se comparan los factores (1 + i) elevados a la cantidad de capitalizaciones. También se puede pasar de una tasa de descuento a una tasa de interés, y viceversa, con el mismo plazo.',
    ],
    example:
      'Un 12% nominal anual capitalizable por mes equivale a 1% mensual y a una TEA de (1 + 0,01)^12 − 1 = 12,68%.',
    formula: {
      expression: 'TEA = (1 + j/m)^m − 1',
      note: 'La tasa efectiva anual reúne el efecto de capitalizar m veces por año. Es la referencia para comparar tasas con distintas frecuencias.',
    },
    formulas: [
      {
        title: 'Tasa proporcional (simple)',
        expression: 'i anual = i del período · m',
        note: 'En interés simple las tasas equivalentes son proporcionales. Si la tasa es mensual, se multiplica por 12; si es trimestral, por 4.',
      },
      {
        title: 'Tasa efectiva anual',
        expression: 'TEA = (1 + i)^m − 1',
        note: 'Convierte la tasa de cada período de capitalización en la tasa anual efectiva.',
      },
      {
        title: 'Tasa del período desde la TEA',
        expression: 'i = (1 + TEA)^(1/m) − 1',
        note: 'Es la operación inversa: permite pasar de la TEA a la tasa de cada período de capitalización.',
      },
      {
        title: 'Tasa nominal a efectiva',
        expression: 'TEA = (1 + j/m)^m − 1',
        note: 'Primero se divide la tasa nominal entre m y luego se capitaliza. La tasa nominal sola no sirve para comparar operaciones.',
      },
      {
        title: 'Equivalencia descuento–interés',
        expression: 'i = d ÷ (1 − d · n)   y   d = i ÷ (1 + i · n)',
        note: 'Permiten pasar de una tasa de descuento a la tasa de interés equivalente, y viceversa, para un mismo plazo n.',
      },
    ],
    symbols: [
      {
        symbol: 'i',
        name: 'Tasa de interés por período',
        description: 'La tasa que se aplica en cada período de capitalización, expresada en decimal. Por ejemplo, 1% mensual = 0,01.',
      },
      {
        symbol: 'TEA',
        name: 'Tasa efectiva anual',
        description: 'La tasa anual real, que incluye el efecto de capitalizar los intereses m veces por año.',
      },
      {
        symbol: 'j',
        name: 'Tasa nominal anual',
        description: 'La tasa anual anunciada sin considerar la capitalización. Se divide entre m para obtener la tasa de cada período: j/m.',
      },
      {
        symbol: 'm',
        name: 'Capitalizaciones por año',
        description: 'La cantidad de veces que los intereses se incorporan al capital en un año: 12 mensual, 4 trimestral, 2 semestral, etc.',
      },
      {
        symbol: 'd',
        name: 'Tasa de descuento',
        description: 'La tasa que se aplica sobre el valor nominal en el descuento comercial. Se usa para convertirla en la tasa de interés equivalente.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'El plazo de la operación, expresado en la misma unidad que la tasa. En la equivalencia descuento–interés debe ser el mismo para ambas tasas.',
      },
    ],
    figureLabel: 'Dos tasas equivalentes producen el mismo monto final en el mismo plazo',
    illustration: 'linear',
  },
  'ecuaciones-de-valor': {
    lead: 'Cuando hay varios pagos u obligaciones en fechas distintas, se trasladan a una fecha focal para compararlos o reemplazarlos por un pago único.',
    conceptTitle: '¿Qué son las ecuaciones de valor?',
    formulaTitle: 'Fórmulas de las ecuaciones de valor',
    whatIs: [
      'Una ecuación de valor es una igualdad que compara obligaciones y pagos ubicados en momentos diferentes. Para resolverla se elige una fecha focal y se traslada cada importe hasta ese momento: los que vencen antes se capitalizan y los que vencen después se descuentan.',
      'La igualdad se plantea como suma de obligaciones trasladadas = suma de pagos trasladados. Si hay una incógnita, se despeja después de aplicar el factor correspondiente. Es la herramienta habitual para refinanciar deudas, comparar ofertas o calcular el saldo de una cuenta.',
    ],
    example:
      'Con una tasa simple del 10% anual y fecha focal hoy, $1.100 a un año y $1.050 a seis meses equivalen a $2.000 hoy: 1.100 ÷ 1,10 + 1.050 ÷ 1,05 = 1.000 + 1.000.',
    formula: {
      expression: 'Σ obligaciones = Σ pagos',
      note: 'Todos los importes se comparan en la misma fecha focal. La igualdad permite despejar el pago único, el saldo o la tasa.',
    },
    formulas: [
      {
        title: 'Ecuación de valor',
        expression: 'Σ obligaciones = Σ pagos',
        note: 'Se plantea en la fecha focal. Cada lado reúne los importes trasladados con el factor que corresponda.',
      },
      {
        title: 'Traslado hacia adelante (simple)',
        expression: 'M = C · (1 + i · n)',
        note: 'Se usa cuando el importe vence antes de la fecha focal y hay que capitalizarlo.',
      },
      {
        title: 'Traslado hacia atrás (simple)',
        expression: 'C = M ÷ (1 + i · n)',
        note: 'Se usa cuando el importe vence después de la fecha focal y hay que descontarlo.',
      },
      {
        title: 'Traslado hacia adelante (compuesto)',
        expression: 'M = C · (1 + i)ⁿ',
        note: 'Con capitalización, el factor se eleva a la cantidad de períodos entre la fecha del importe y la fecha focal.',
      },
      {
        title: 'Traslado hacia atrás (compuesto)',
        expression: 'C = M ÷ (1 + i)ⁿ',
        note: 'Es el valor presente del importe en la fecha focal cuando la tasa es compuesta.',
      },
    ],
    symbols: [
      {
        symbol: 'Σ',
        name: 'Sumatoria',
        description: 'Indica que se suman todos los importes trasladados a la fecha focal.',
      },
      {
        symbol: 'M',
        name: 'Monto o valor futuro',
        description: 'El importe llevado hacia adelante hasta la fecha focal.',
      },
      {
        symbol: 'C',
        name: 'Capital o valor actual',
        description: 'El importe llevado hacia atrás hasta la fecha focal.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa que se usa para trasladar los importes. Debe estar en la misma unidad que el tiempo.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'La cantidad de períodos entre la fecha de cada importe y la fecha focal.',
      },
      {
        symbol: 'FF',
        name: 'Fecha focal',
        description: 'El momento elegido para comparar todos los importes. Puede ser hoy, el vencimiento de una deuda o cualquier otra fecha.',
      },
    ],
    figureLabel: 'Los importes se trasladan a una fecha focal para poder compararlos',
    illustration: 'linear',
  },
  'diagrama-de-tiempo': {
    lead: 'Antes de calcular, ubicá cada ingreso y cada pago en su fecha. El diagrama de tiempo ordena el problema y evita errores.',
    conceptTitle: '¿Qué es un diagrama de tiempo?',
    formulaTitle: 'Cómo trasladar los flujos a una fecha focal',
    whatIs: [
      'El diagrama de tiempo es una representación gráfica de una operación financiera. Sobre una línea horizontal se marcan los períodos y, en cada fecha, se dibujan flechas hacia arriba para los ingresos y hacia abajo para los egresos.',
      'Sirve para identificar la fecha focal, la unidad de tiempo, el capital inicial, los pagos intermedios y el monto final. Si un flujo se ubica en el período equivocado, el resultado será incorrecto aunque la operación aritmética esté bien hecha.',
    ],
    example:
      'Una inversión de $5.000 hoy que devuelve $2.000 a los 6 meses y $3.500 a los 12 meses se dibuja con una flecha hacia abajo en 0 y dos flechas hacia arriba en 0,5 y 1 año.',
    formula: {
      expression: 'V_FF = Σ F_k · (1 + i)^(FF − k)',
      note: 'Cada flujo se capitaliza si ocurre antes de la fecha focal y se descuenta si ocurre después. El exponente es la distancia en períodos entre k y FF.',
    },
    formulas: [
      {
        title: 'Ubicación de un flujo',
        expression: 'F_k en el período k',
        note: 'Cada importe se dibuja en la fecha en que realmente ocurre, no en la fecha en que se decide.',
      },
      {
        title: 'Traslado a la fecha focal',
        expression: 'V_FF = F_k · (1 + i)^(FF − k)',
        note: 'Si FF > k, el flujo se capitaliza; si FF < k, se descuenta con exponente negativo.',
      },
      {
        title: 'Convención de signos',
        expression: 'Ingresos (+) · Egresos (−)',
        note: 'Mantené la misma convención en todo el diagrama para que la suma tenga sentido.',
      },
      {
        title: 'Equilibrio en la fecha focal',
        expression: 'Σ V_FF (entradas) = Σ V_FF (salidas)',
        note: 'La igualdad permite despejar un pago, un saldo o una tasa desconocida.',
      },
    ],
    symbols: [
      {
        symbol: 'F_k',
        name: 'Flujo del período k',
        description: 'El importe que entra o sale en el momento k.',
      },
      {
        symbol: 'k',
        name: 'Momento del flujo',
        description: 'La fecha, medida en períodos, en la que ocurre el importe.',
      },
      {
        symbol: 'FF',
        name: 'Fecha focal',
        description: 'El momento elegido para comparar todos los flujos.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período que se usa para trasladar los importes.',
      },
      {
        symbol: 'n',
        name: 'Plazo total',
        description: 'La cantidad de períodos que abarca la operación.',
      },
      {
        symbol: 'Σ',
        name: 'Sumatoria',
        description: 'Indica que se suman todos los flujos trasladados a la fecha focal.',
      },
    ],
    figureLabel: 'Cada flujo se ubica en su fecha y se traslada a la fecha focal',
    illustration: 'linear',
  },
  'tasas-equivalentes': {
    lead: 'Una tasa nominal no se compara directamente con una efectiva. Convertí ambas a la misma base para saber cuál cuesta más.',
    conceptTitle: '¿Qué son las tasas equivalentes?',
    formulaTitle: 'Fórmulas de tasas equivalentes, efectiva y nominal',
    whatIs: [
      'Dos tasas son equivalentes cuando, aplicadas al mismo capital y durante el mismo plazo, producen el mismo monto final. No tienen que coincidir numéricamente: lo que importa es que el efecto financiero sea el mismo.',
      'En interés simple las tasas equivalentes son proporcionales: una tasa mensual se multiplica por 12 para obtener la anual. En interés compuesto la equivalencia es multiplicativa, porque los intereses se capitalizan y la tasa se aplica sobre un capital cada vez mayor.',
      'La tasa nominal (j) se anuncia junto con la frecuencia de capitalización m. La tasa del período es j/m. La tasa efectiva anual (TEA) incorpora la capitalización y es la referencia para comparar operaciones.',
    ],
    example:
      'Un 24% nominal anual capitalizable mensualmente equivale a 2% mensual y a una TEA de (1,02)^12 − 1 = 26,82%. Comparar ese 24% con una tasa efectiva del 25% sería incorrecto.',
    formula: {
      expression: 'TEA = (1 + j/m)^m − 1',
      note: 'La TEA reúne el efecto de capitalizar m veces por año y permite comparar tasas con distintas frecuencias.',
    },
    formulas: [
      {
        title: 'Tasa del período',
        expression: 'i = j ÷ m',
        note: 'Se obtiene dividiendo la tasa nominal anual entre la cantidad de capitalizaciones del año.',
      },
      {
        title: 'Tasa efectiva anual',
        expression: 'TEA = (1 + i)^m − 1',
        note: 'Capitaliza la tasa del período durante m períodos para obtener el rendimiento anual efectivo.',
      },
      {
        title: 'Tasa nominal desde la TEA',
        expression: 'j = m · [(1 + TEA)^(1/m) − 1]',
        note: 'Es la operación inversa: permite expresar una tasa efectiva como tasa nominal con capitalización m.',
      },
      {
        title: 'Equivalencia entre períodos',
        expression: '(1 + i_1)^m_1 = (1 + i_2)^m_2',
        note: 'Dos tasas son equivalentes si sus factores de capitalización anual producen el mismo resultado.',
      },
      {
        title: 'Tasa proporcional simple',
        expression: 'i_anual = i_mensual · 12',
        note: 'En interés simple no hay capitalización: la tasa anual es proporcional a la mensual.',
      },
    ],
    symbols: [
      {
        symbol: 'j',
        name: 'Tasa nominal anual',
        description: 'La tasa anunciada por año, sin incorporar el efecto de la capitalización.',
      },
      {
        symbol: 'm',
        name: 'Capitalizaciones por año',
        description: 'La cantidad de veces que se capitaliza en un año: 12 mensual, 4 trimestral, 2 semestral, etc.',
      },
      {
        symbol: 'i',
        name: 'Tasa del período',
        description: 'La tasa que se aplica en cada período de capitalización, expresada en decimal.',
      },
      {
        symbol: 'TEA',
        name: 'Tasa efectiva anual',
        description: 'La tasa anual real, que incluye el efecto de capitalizar los intereses m veces por año.',
      },
      {
        symbol: 'i_1, i_2',
        name: 'Tasas equivalentes',
        description: 'Dos tasas con distinta frecuencia que producen el mismo monto final en el mismo plazo.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'El plazo de la operación, expresado en la misma unidad que la tasa.',
      },
    ],
    figureLabel: 'Dos tasas equivalentes producen el mismo monto final en el mismo plazo',
    illustration: 'compound',
  },
  'ecuaciones-de-valor-equivalente': {
    lead: 'Reemplazá varias deudas o pagos por una nueva propuesta, siempre que el valor sea el mismo en la fecha focal.',
    conceptTitle: '¿Qué es una ecuación de valor equivalente?',
    formulaTitle: 'Fórmulas de las ecuaciones de valor equivalente',
    whatIs: [
      'Una ecuación de valor equivalente plantea la igualdad entre dos conjuntos de flujos en una fecha común. Se usa para refinanciar deudas, comparar ofertas de pago o calcular el saldo de una operación con interés compuesto.',
      'Cada importe se traslada a la fecha focal con el factor (1 + i)^n. Los flujos que vencen antes se capitalizan; los que vencen después se descuentan. La ecuación se resuelve despejando el pago o el saldo desconocido.',
    ],
    example:
      'Una deuda de $10.000 a 6 meses y otra de $12.000 a 12 meses se reemplazan por un pago único a 9 meses. Con una tasa del 2% mensual, cada deuda se traslada a la fecha focal y se suman.',
    formula: {
      expression: 'Σ obligaciones = Σ pagos (en la misma fecha focal)',
      note: 'La igualdad se plantea en una fecha común. Si la incógnita es un pago, se despeja después de trasladar todos los importes.',
    },
    formulas: [
      {
        title: 'Ecuación de valor',
        expression: 'Σ F_antes = Σ F_después',
        note: 'Los dos conjuntos de flujos deben valer lo mismo en la fecha focal elegida.',
      },
      {
        title: 'Traslado compuesto',
        expression: 'V_FF = F_k · (1 + i)^(FF − k)',
        note: 'El exponente es la cantidad de períodos entre la fecha del flujo y la fecha focal.',
      },
      {
        title: 'Pago único equivalente',
        expression: 'P = Σ F_k · (1 + i)^(FF − k)',
        note: 'Es la suma de todos los flujos trasladados a la fecha focal, incluida la incógnita si corresponde.',
      },
      {
        title: 'Saldo en la fecha focal',
        expression: 'Saldo = Σ deudas − Σ pagos',
        note: 'Un saldo positivo indica que todavía queda una obligación pendiente en esa fecha.',
      },
    ],
    symbols: [
      {
        symbol: 'FF',
        name: 'Fecha focal',
        description: 'El momento elegido para comparar todos los importes de la operación.',
      },
      {
        symbol: 'F_k',
        name: 'Flujo del período k',
        description: 'Cada deuda o pago que se traslada a la fecha focal.',
      },
      {
        symbol: 'P',
        name: 'Pago equivalente',
        description: 'El importe único que reemplaza al conjunto de flujos originales.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período que se usa para capitalizar o descontar los flujos.',
      },
      {
        symbol: 'n',
        name: 'Tiempo',
        description: 'La cantidad de períodos entre cada flujo y la fecha focal.',
      },
      {
        symbol: 'Σ',
        name: 'Sumatoria',
        description: 'Indica que se suman todos los importes trasladados a la fecha focal.',
      },
    ],
    figureLabel: 'Los flujos de ambas propuestas se comparan en la misma fecha focal',
    illustration: 'compound',
  },
  'anualidades': {
    lead: 'Una serie de pagos iguales y periódicos se puede resumir en un solo valor actual o futuro.',
    conceptTitle: '¿Qué es una anualidad?',
    formulaTitle: 'Fórmulas de las anualidades',
    whatIs: [
      'Una anualidad es un conjunto de pagos iguales realizados a intervalos regulares durante un plazo. Cada pago se llama renta (R), la cantidad de pagos es n y la tasa por período es i.',
      'En una anualidad vencida, el primer pago se hace al final del período 1 y el último al final del período n. Su valor actual es la suma de los valores presentes de cada pago; su valor futuro es el monto acumulado al final del último período.',
    ],
    example:
      'Un préstamo de $100.000 a 12 meses con pagos mensuales iguales y una tasa del 2% mensual se repaga con una renta calculada con el factor de recuperación de capital.',
    formula: {
      expression: 'C = R · [(1 + i)^n − 1] ÷ [i(1 + i)^n]',
      note: 'Es el valor actual de una serie de n pagos iguales de R, realizados al final de cada período.',
    },
    formulas: [
      {
        title: 'Valor actual',
        expression: 'C = R · [(1 + i)^n − 1] ÷ [i(1 + i)^n]',
        note: 'Trae todos los pagos al momento cero. Es el factor de actualización de una anualidad vencida.',
      },
      {
        title: 'Valor futuro',
        expression: 'M = R · [((1 + i)^n − 1) ÷ i]',
        note: 'Acumula los pagos hasta el final del último período, incluidos los intereses capitalizados.',
      },
      {
        title: 'Renta desde el valor actual',
        expression: 'R = C · [i(1 + i)^n] ÷ [(1 + i)^n − 1]',
        note: 'Permite calcular la cuota necesaria para amortizar un préstamo de valor C en n pagos.',
      },
      {
        title: 'Renta desde el valor futuro',
        expression: 'R = M · [i ÷ ((1 + i)^n − 1)]',
        note: 'Calcula el pago periódico necesario para alcanzar un monto futuro M.',
      },
      {
        title: 'Número de pagos',
        expression: 'n = −log(1 − C·i ÷ R) ÷ log(1 + i)',
        note: 'Se usa cuando se conoce la renta y el valor actual. Requiere que C·i ÷ R sea menor que 1.',
      },
    ],
    symbols: [
      {
        symbol: 'R',
        name: 'Renta o pago',
        description: 'El importe igual que se paga o se recibe en cada período.',
      },
      {
        symbol: 'C',
        name: 'Valor actual',
        description: 'El valor equivalente de toda la serie en el momento cero.',
      },
      {
        symbol: 'M',
        name: 'Valor futuro',
        description: 'El valor equivalente de toda la serie al final del último período.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período de la anualidad, expresada en decimal.',
      },
      {
        symbol: 'n',
        name: 'Número de pagos',
        description: 'La cantidad de rentas iguales que componen la anualidad.',
      },
    ],
    figureLabel: 'Los pagos iguales se distribuyen en el tiempo y equivalen a un valor único',
    illustration: 'linear',
  },
  'tipos-de-anualidades': {
    lead: 'Nueve clasificaciones, tres preguntas: ¿el pago es seguro?, ¿cuándo se paga?, ¿cuánto dura? Cada tipo ajusta la fórmula de la anualidad.',
    conceptTitle: '¿Qué tipos de anualidades existen?',
    formulaTitle: 'Fórmulas según el tipo de anualidad',
    whatIs: [
      'Las anualidades se clasifican desde tres criterios que se combinan entre sí: la certeza del pago (cierta o eventual), el momento del pago (anticipada o vencida) y el momento en que comienza la serie (inmediata o diferida). A ellos se suman la relación entre pago y capitalización (simple o general) y la duración (perpetua).',
      'En esta página vas a encontrar los nueve tipos con su concepto, un ejemplo, sus fórmulas y el significado de cada símbolo. Las fórmulas de vencida, anticipada, diferida y perpetua son la base; las demás se obtienen combinándolas.',
    ],
    example:
      'Una renta de $1.000 mensuales durante 12 meses es vencida si el primer pago se hace al final del mes 1, y anticipada si se hace hoy. Si además el plazo se conoce de antemano, también es cierta e inmediata.',
    formula: {
      expression: 'C_anticipada = C_vencida · (1 + i)',
      simple: 'Anticipada = vencida × (1 + tasa)',
      note: 'Cada pago de una anualidad anticipada se adelanta un período, por eso su valor actual es el de la vencida multiplicado por (1 + i).',
    },
    formulas: [
      {
        title: 'Vencida',
        expression: 'C = R · [1 − (1 + i)^−n] ÷ i',
        simple: 'Valor actual = pago × factor de anualidad',
        note: 'El primer pago ocurre al final del período 1. Es la forma más habitual de una anualidad.',
      },
      {
        title: 'Anticipada',
        expression: 'C_a = R · [1 − (1 + i)^−n] ÷ i · (1 + i)',
        simple: 'Valor actual = pago × factor de anualidad × (1 + tasa)',
        note: 'El primer pago ocurre en el momento cero. Se multiplica el valor de la vencida por (1 + i).',
      },
      {
        title: 'Diferida',
        expression: 'C_d = C_vencida · (1 + i)^−k',
        simple: 'Valor actual = valor de la vencida descontado k períodos',
        note: 'k es la cantidad de períodos de gracia entre hoy y el primer pago.',
      },
      {
        title: 'Perpetua vencida',
        expression: 'C = R ÷ i',
        simple: 'Valor actual = pago ÷ tasa',
        note: 'Cuando n tiende a infinito, el valor actual depende solo de la renta y de la tasa.',
      },
      {
        title: 'Perpetua anticipada',
        expression: 'C = (R ÷ i) · (1 + i)',
        simple: 'Valor actual = (pago ÷ tasa) × (1 + tasa)',
        note: 'Es una perpetuidad cuyo primer pago se realiza hoy.',
      },
    ],
    symbols: [
      {
        symbol: 'R',
        name: 'Renta o pago',
        description: 'El importe igual que se repite en cada período.',
      },
      {
        symbol: 'C',
        name: 'Valor actual',
        description: 'El valor de la anualidad en el momento cero.',
      },
      {
        symbol: 'C_a',
        name: 'Valor actual anticipado',
        description: 'El valor actual cuando los pagos se realizan al inicio de cada período.',
      },
      {
        symbol: 'C_d',
        name: 'Valor actual diferido',
        description: 'El valor actual cuando el primer pago se hace después de k períodos de gracia.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período de la anualidad.',
      },
      {
        symbol: 'n',
        name: 'Número de pagos',
        description: 'La cantidad de rentas de la anualidad.',
      },
      {
        symbol: 'k',
        name: 'Períodos de gracia',
        description: 'La cantidad de períodos que se espera antes del primer pago de una anualidad diferida.',
      },
    ],
    types: [
      {
        id: 'cierta',
        name: 'Anualidad cierta',
        tagline: 'Plazo y pagos conocidos de antemano.',
        whatIs: [
          'Una anualidad es cierta cuando se conocen con certeza la fecha de inicio, la fecha de fin y el importe de cada pago. No depende de que ocurra un evento aleatorio: si el contrato existe, los pagos se realizan.',
          'Es el caso de un préstamo con cuotas fijas, un alquiler pactado por un plazo o un plan de ahorro. Por eso se resuelve con las fórmulas habituales de anualidad vencida o anticipada.',
        ],
        example:
          'Un préstamo de $50.000 a 24 cuotas mensuales iguales es una anualidad cierta: se sabe cuándo empieza, cuándo termina y cuánto se paga en cada cuota.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C = R · [1 − (1 + i)^−n] ÷ i',
            simple: 'Valor actual = pago × factor de anualidad',
            note: 'Suma el valor presente de los n pagos ciertos.',
          },
          {
            title: 'Valor futuro',
            expression: 'M = R · [((1 + i)^n − 1) ÷ i]',
            simple: 'Valor futuro = pago × factor de capitalización',
            note: 'Acumula los pagos hasta el final del plazo.',
          },
          {
            title: 'Renta',
            expression: 'R = C · [i(1 + i)^n] ÷ [(1 + i)^n − 1]',
            simple: 'Pago = valor actual ÷ factor de anualidad',
            note: 'Calcula la cuota constante que amortiza un capital conocido.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga o se recibe en cada período.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor equivalente de toda la serie en el momento cero.',
          },
          {
            symbol: 'M',
            name: 'Valor futuro',
            description: 'El valor equivalente de la serie al final del último período.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período de la anualidad, expresada en decimal.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de pagos ciertos que componen la anualidad.',
          },
        ],
      },
      {
        id: 'eventual',
        name: 'Anualidad eventual',
        tagline: 'Los pagos dependen de un evento incierto.',
        whatIs: [
          'Una anualidad eventual —también llamada contingente— es aquella en la que los pagos dependen de que ocurra un evento aleatorio. No se sabe con certeza si el pago se hará ni cuántos pagos habrá.',
          'Ejemplos típicos son un seguro de vida, una renta vitalicia o una indemnización por siniestro. Para valorarla se pondera cada pago por la probabilidad de que ocurra y luego se descuenta a valor presente.',
        ],
        example:
          'Una renta vitalicia promete $10.000 al año mientras viva una persona. El pago del año t solo ocurre si la persona sigue con vida, por eso se multiplica por la probabilidad de supervivencia p_t.',
        formulas: [
          {
            title: 'Valor actual esperado',
            expression: 'C = Σ R · (1 + i)^−t · p_t',
            simple: 'Valor actual = suma de pagos esperados descontados',
            note: 'Cada pago se descuenta y se pondera por la probabilidad de que se realice.',
          },
          {
            title: 'Valor esperado de un pago',
            expression: 'E[R_t] = R · p_t',
            simple: 'Pago esperado = pago × probabilidad de que ocurra',
            note: 'Es el importe esperado del pago del período t.',
          },
          {
            title: 'Valor futuro esperado',
            expression: 'M = Σ R · (1 + i)^(n − t) · p_t',
            simple: 'Valor futuro = suma de pagos esperados capitalizados',
            note: 'Lleva los pagos esperados al final del horizonte.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe prometido si el evento que habilita el pago ocurre.',
          },
          {
            symbol: 'p_t',
            name: 'Probabilidad de pago',
            description: 'La probabilidad de que el pago del período t se realice. Está entre 0 y 1.',
          },
          {
            symbol: 't',
            name: 'Período',
            description: 'El momento en el que podría ocurrir el pago, medido desde hoy.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa usada para descontar los pagos esperados.',
          },
          {
            symbol: 'n',
            name: 'Horizonte',
            description: 'El último período en el que podría haber pago.',
          },
          {
            symbol: 'Σ',
            name: 'Sumatoria',
            description: 'Indica que se suman todos los pagos esperados descontados.',
          },
        ],
      },
      {
        id: 'anticipada',
        name: 'Anualidad anticipada',
        tagline: 'El pago se realiza al inicio de cada período.',
        whatIs: [
          'En una anualidad anticipada el primer pago se hace en el momento cero y el último al inicio del período n. Cada renta se adelanta un período respecto de la anualidad vencida.',
          'Por eso su valor actual es mayor: todos los pagos se descuentan un período menos. Se usa en alquileres pagados por adelantado, seguros o cuotas que se abonan al comenzar el mes.',
        ],
        example:
          'Un alquiler de $1.000 mensuales que se paga el primer día de cada mes, durante 12 meses, es una anualidad anticipada.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C_a = R · [1 − (1 + i)^−n] ÷ i · (1 + i)',
            simple: 'Valor actual = pago × factor de anualidad × (1 + tasa)',
            note: 'Es el valor de la anualidad vencida multiplicado por (1 + i).',
          },
          {
            title: 'Valor futuro',
            expression: 'M_a = R · [((1 + i)^n − 1) ÷ i] · (1 + i)',
            simple: 'Valor futuro = pago × factor de capitalización × (1 + tasa)',
            note: 'Cada pago capitaliza un período adicional.',
          },
          {
            title: 'Relación con la vencida',
            expression: 'C_a = C · (1 + i)',
            simple: 'Anticipada = vencida × (1 + tasa)',
            note: 'La anticipada vale (1 + i) veces la vencida equivalente.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga al inicio de cada período.',
          },
          {
            symbol: 'C_a',
            name: 'Valor actual anticipado',
            description: 'El valor de la serie cuando los pagos se hacen al inicio del período.',
          },
          {
            symbol: 'M_a',
            name: 'Valor futuro anticipado',
            description: 'El monto acumulado al final del plazo con pagos adelantados.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período de la anualidad.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de rentas anticipadas de la serie.',
          },
          {
            symbol: 'C',
            name: 'Valor actual vencido',
            description: 'El valor de la anualidad vencida equivalente, usado como referencia.',
          },
        ],
      },
      {
        id: 'vencida',
        name: 'Anualidad vencida',
        tagline: 'El pago se realiza al final de cada período.',
        whatIs: [
          'En una anualidad vencida el primer pago ocurre al final del período 1 y el último al final del período n. Es la forma más habitual de modelar préstamos, cuotas y fondos de ahorro.',
          'Su valor actual suma los valores presentes de cada pago; su valor futuro los acumula hasta el final del último período.',
        ],
        example:
          'Una compra en 12 cuotas mensuales iguales, donde la primera cuota se paga al cabo de un mes, es una anualidad vencida.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C = R · [1 − (1 + i)^−n] ÷ i',
            simple: 'Valor actual = pago × factor de anualidad',
            note: 'Trae los n pagos al momento cero.',
          },
          {
            title: 'Valor futuro',
            expression: 'M = R · [((1 + i)^n − 1) ÷ i]',
            simple: 'Valor futuro = pago × factor de capitalización',
            note: 'Acumula los pagos hasta el final del período n.',
          },
          {
            title: 'Renta desde el valor actual',
            expression: 'R = C · [i(1 + i)^n] ÷ [(1 + i)^n − 1]',
            simple: 'Pago = valor actual ÷ factor de anualidad',
            note: 'Calcula la cuota que amortiza un capital en n pagos.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga al final de cada período.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor de la serie en el momento cero.',
          },
          {
            symbol: 'M',
            name: 'Valor futuro',
            description: 'El valor de la serie al final del último período.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período de la anualidad.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de rentas vencidas de la serie.',
          },
        ],
      },
      {
        id: 'inmediata',
        name: 'Anualidad inmediata',
        tagline: 'El primer pago ocurre en el primer período, sin espera.',
        whatIs: [
          'Una anualidad inmediata comienza a pagarse apenas se contrata: el primer pago se ubica en el período 1 si es vencida, o en el período 0 si es anticipada. No existe un plazo de gracia entre el acuerdo y el primer pago.',
          'La distinción importa porque una anualidad diferida pospone el primer pago k períodos. En la inmediata, k = 0.',
        ],
        example:
          'Un préstamo que se otorga hoy y cuya primera cuota vence dentro de un mes es una anualidad inmediata.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C = R · [1 − (1 + i)^−n] ÷ i',
            simple: 'Valor actual = pago × factor de anualidad (sin espera)',
            note: 'Con el primer pago en el período 1 y sin períodos de gracia.',
          },
          {
            title: 'Condición de inmediatez',
            expression: 'k = 0',
            simple: 'La espera antes del primer pago es cero',
            note: 'No hay espera entre la fecha de contratación y el primer pago.',
          },
          {
            title: 'Valor actual con pago en 0',
            expression: 'C_a = R · [1 − (1 + i)^−n] ÷ i · (1 + i)',
            simple: 'Valor actual = pago × factor de anualidad × (1 + tasa)',
            note: 'Si el primer pago es inmediato y anticipado, se usa el factor anticipado.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga desde el primer período.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor de la serie en el momento de la contratación.',
          },
          {
            symbol: 'C_a',
            name: 'Valor actual anticipado',
            description: 'El valor de la serie cuando el primer pago ocurre en el momento cero.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período de la anualidad.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de rentas de la serie.',
          },
          {
            symbol: 'k',
            name: 'Períodos de gracia',
            description: 'En una anualidad inmediata vale 0: no hay espera antes del primer pago.',
          },
        ],
      },
      {
        id: 'diferida',
        name: 'Anualidad diferida',
        tagline: 'El primer pago se pospone k períodos.',
        whatIs: [
          'Una anualidad diferida es aquella cuyo primer pago se realiza después de un plazo de gracia de k períodos. Durante ese tiempo no hay pagos, pero la tasa sigue actuando.',
          'Para valorarla se calcula primero el valor actual de la anualidad en el momento del primer pago y luego se descuenta ese valor k períodos hacia hoy.',
        ],
        example:
          'Un crédito que se entrega hoy, no exige pagos durante 6 meses y luego cobra 18 cuotas mensuales, es una anualidad diferida con k = 6.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C_d = R · [1 − (1 + i)^−n] ÷ i · (1 + i)^−k',
            simple: 'Valor actual = valor de la anualidad descontado k períodos',
            note: 'Primero se valora la anualidad al inicio de los pagos y luego se descuenta k períodos.',
          },
          {
            title: 'Valor al inicio de los pagos',
            expression: 'C_k = R · [1 − (1 + i)^−n] ÷ i',
            simple: 'Valor en el período k = pago × factor de anualidad',
            note: 'Es el valor de la anualidad en el momento en que comienza la serie.',
          },
          {
            title: 'Relación con la inmediata',
            expression: 'C_d = C · (1 + i)^−k',
            simple: 'Diferida = inmediata descontada k períodos',
            note: 'La diferencia es el descuento por los k períodos de gracia.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga una vez terminado el período de gracia.',
          },
          {
            symbol: 'C_d',
            name: 'Valor actual diferido',
            description: 'El valor de la serie hoy, antes de que comiencen los pagos.',
          },
          {
            symbol: 'C_k',
            name: 'Valor al inicio de los pagos',
            description: 'El valor de la anualidad en el período k, cuando se hace el primer pago.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período usada para valorar y descontar la serie.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de rentas que se pagan después del diferimiento.',
          },
          {
            symbol: 'k',
            name: 'Períodos de gracia',
            description: 'La cantidad de períodos que se espera antes del primer pago.',
          },
        ],
      },
      {
        id: 'simple',
        name: 'Anualidad simple',
        tagline: 'El período de pago coincide con el de capitalización.',
        whatIs: [
          'Una anualidad simple es aquella en la que el período de pago coincide con el período de capitalización de la tasa. Por ejemplo, pagos mensuales con una tasa mensual, o pagos anuales con una tasa anual.',
          'Como no hay que convertir la tasa, se aplican directamente las fórmulas de anualidad con la tasa del período.',
        ],
        example:
          'Pagos mensuales con una tasa del 2% mensual forman una anualidad simple: la unidad de pago y la de capitalización son la misma.',
        formulas: [
          {
            title: 'Valor actual',
            expression: 'C = R · [1 − (1 + i)^−n] ÷ i',
            simple: 'Valor actual = pago × factor de anualidad',
            note: 'Se usa directamente la tasa del período de pago.',
          },
          {
            title: 'Condición de anualidad simple',
            expression: 'período de pago = período de capitalización',
            simple: 'La tasa se usa tal cual, sin convertirla',
            note: 'Si coinciden, no hace falta convertir la tasa.',
          },
          {
            title: 'Valor futuro',
            expression: 'M = R · [((1 + i)^n − 1) ÷ i]',
            simple: 'Valor futuro = pago × factor de capitalización',
            note: 'Los pagos y la capitalización avanzan al mismo ritmo.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga en cada período.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor de la serie en el momento cero.',
          },
          {
            symbol: 'M',
            name: 'Valor futuro',
            description: 'El valor de la serie al final del último período.',
          },
          {
            symbol: 'i',
            name: 'Tasa del período',
            description: 'La tasa que coincide con la frecuencia de pago y de capitalización.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad de rentas de la serie.',
          },
        ],
      },
      {
        id: 'general',
        name: 'Anualidad general',
        tagline: 'El período de pago no coincide con el de capitalización.',
        whatIs: [
          'Una anualidad general es aquella en la que el período de pago es distinto del período de capitalización. Por ejemplo, pagos trimestrales con capitalización mensual, o pagos anuales con capitalización semestral.',
          'Antes de aplicar la fórmula hay que convertir la tasa de capitalización a una tasa efectiva del período de pago. Luego se trabaja como una anualidad simple.',
        ],
        example:
          'Pagos semestrales con una tasa del 12% anual capitalizable mensualmente: primero se obtiene la tasa efectiva semestral y después se valora la serie.',
        formulas: [
          {
            title: 'Tasa del período de pago',
            expression: 'i_p = (1 + i_c)^(m_c ÷ m_p) − 1',
            simple: 'Tasa de pago = tasa de capitalización convertida al período de pago',
            note: 'Convierte la tasa de capitalización a la tasa efectiva de cada período de pago.',
          },
          {
            title: 'Valor actual',
            expression: 'C = R · [1 − (1 + i_p)^−n] ÷ i_p',
            simple: 'Valor actual = pago × factor de anualidad con la tasa convertida',
            note: 'Se aplica la fórmula de anualidad con la tasa convertida.',
          },
          {
            title: 'Valor futuro',
            expression: 'M = R · [((1 + i_p)^n − 1) ÷ i_p]',
            simple: 'Valor futuro = pago × factor de capitalización con la tasa convertida',
            note: 'n es la cantidad de pagos, no de capitalizaciones.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se paga en cada período de pago.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor de la serie en el momento cero.',
          },
          {
            symbol: 'M',
            name: 'Valor futuro',
            description: 'El valor de la serie al final del último pago.',
          },
          {
            symbol: 'i_p',
            name: 'Tasa del período de pago',
            description: 'La tasa efectiva equivalente a cada período de pago.',
          },
          {
            symbol: 'i_c',
            name: 'Tasa de capitalización',
            description: 'La tasa efectiva del período de capitalización original.',
          },
          {
            symbol: 'm_c',
            name: 'Capitalizaciones por año',
            description: 'La cantidad de veces que capitaliza la tasa en un año.',
          },
          {
            symbol: 'm_p',
            name: 'Pagos por año',
            description: 'La cantidad de pagos que se realizan en un año.',
          },
          {
            symbol: 'n',
            name: 'Número de pagos',
            description: 'La cantidad total de rentas de la serie.',
          },
        ],
      },
      {
        id: 'perpetua',
        name: 'Anualidad perpetua',
        tagline: 'Los pagos continúan indefinidamente.',
        whatIs: [
          'Una anualidad perpetua no tiene fecha de finalización: los pagos se repiten para siempre. Como n tiende a infinito, el valor actual se simplifica y depende solo de la renta y de la tasa.',
          'Se usa para valorar acciones preferentes, rentas vitalicias o proyectos que generan un flujo constante sin horizonte definido.',
        ],
        example:
          'Un fondo que paga $500 al año de forma indefinida, con una tasa del 5% anual, vale hoy $500 ÷ 0,05 = $10.000.',
        formulas: [
          {
            title: 'Perpetua vencida',
            expression: 'C = R ÷ i',
            simple: 'Valor actual = pago ÷ tasa',
            note: 'El primer pago ocurre al final del período 1 y la serie no termina.',
          },
          {
            title: 'Perpetua anticipada',
            expression: 'C_a = (R ÷ i) · (1 + i)',
            simple: 'Valor actual = (pago ÷ tasa) × (1 + tasa)',
            note: 'El primer pago ocurre hoy y luego se repite cada período.',
          },
          {
            title: 'Renta de una perpetuidad',
            expression: 'R = C · i',
            simple: 'Pago = valor actual × tasa',
            note: 'Permite calcular el pago perpetuo que genera un capital dado.',
          },
        ],
        symbols: [
          {
            symbol: 'R',
            name: 'Renta o pago',
            description: 'El importe igual que se repite indefinidamente.',
          },
          {
            symbol: 'C',
            name: 'Valor actual',
            description: 'El valor hoy de una serie infinita de pagos.',
          },
          {
            symbol: 'C_a',
            name: 'Valor actual anticipado',
            description: 'El valor de la perpetuidad cuando el primer pago se hace hoy.',
          },
          {
            symbol: 'i',
            name: 'Tasa de interés',
            description: 'La tasa por período usada para descontar los pagos.',
          },
        ],
      },
    ],
    figureLabel: 'El momento del primer pago cambia el valor actual de la serie',
    illustration: 'linear',
  },
  gradientes: {
    lead: 'Cuando los pagos cambian en una cantidad constante, la serie se separa en una renta base y un gradiente.',
    conceptTitle: '¿Qué es un gradiente?',
    formulaTitle: 'Fórmulas de los gradientes',
    whatIs: [
      'Un gradiente es una serie de pagos que cambia de un período a otro. En el gradiente aritmético, cada pago aumenta o disminuye en una cantidad constante G. Por ejemplo, un mantenimiento que sube $200 cada mes.',
      'El flujo se separa en una renta base R (el primer pago) y un gradiente G que comienza en el segundo período. El valor actual total es la suma del valor actual de la renta y el valor actual del gradiente.',
    ],
    example:
      'Pagos de $1.000, $1.200, $1.400 y $1.600 forman un gradiente aritmético con R = $1.000 y G = $200.',
    formula: {
      expression: 'C_G = G · [(1 + i)^n − i·n − 1] ÷ [i²(1 + i)^n]',
      note: 'Es el valor actual del gradiente puro. Luego se suma el valor actual de la renta base para obtener el total.',
    },
    formulas: [
      {
        title: 'Valor actual del gradiente',
        expression: 'C_G = G · [(1 + i)^n − i·n − 1] ÷ [i²(1 + i)^n]',
        note: 'El primer gradiente ocurre en el período 2; por eso la fórmula descuenta un período adicional.',
      },
      {
        title: 'Valor futuro del gradiente',
        expression: 'M_G = G · [((1 + i)^n − 1) ÷ i − n] ÷ i',
        note: 'Lleva el gradiente al final del horizonte. El resultado se suma al valor futuro de la renta base.',
      },
      {
        title: 'Valor actual total',
        expression: 'C = R · [(1 + i)^n − 1] ÷ [i(1 + i)^n] + C_G',
        note: 'Combina la renta base y el gradiente. Si el gradiente es decreciente, G se reemplaza con signo negativo.',
      },
      {
        title: 'Gradiente desde el valor actual',
        expression: 'G = C_G · [i²(1 + i)^n] ÷ [(1 + i)^n − i·n − 1]',
        note: 'Permite despejar el cambio constante cuando se conoce el valor actual del gradiente.',
      },
    ],
    symbols: [
      {
        symbol: 'G',
        name: 'Gradiente',
        description: 'La cantidad constante que se suma o se resta a cada pago. Puede ser positiva o negativa.',
      },
      {
        symbol: 'R',
        name: 'Renta base',
        description: 'El primer pago de la serie, antes de aplicar el gradiente.',
      },
      {
        symbol: 'C',
        name: 'Valor actual total',
        description: 'La suma del valor actual de la renta base y del gradiente.',
      },
      {
        symbol: 'C_G',
        name: 'Valor actual del gradiente',
        description: 'El valor presente de la parte de la serie que cambia en G cada período.',
      },
      {
        symbol: 'M_G',
        name: 'Valor futuro del gradiente',
        description: 'El monto acumulado del gradiente al final del horizonte.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período que se usa para actualizar o capitalizar los pagos.',
      },
      {
        symbol: 'n',
        name: 'Número de períodos',
        description: 'La cantidad de pagos que componen la serie.',
      },
    ],
    figureLabel: 'Cada pago cambia en una cantidad constante G',
    illustration: 'linear',
  },
  'tipos-de-gradientes': {
    lead: 'El gradiente aritmético cambia en una suma fija; el geométrico, en un porcentaje. Identificá el patrón antes de elegir la fórmula.',
    conceptTitle: '¿Qué tipos de gradientes existen?',
    formulaTitle: 'Fórmulas de los tipos de gradiente',
    whatIs: [
      'Gradiente aritmético: los pagos varían en una cantidad constante G. Puede ser creciente (G > 0) o decreciente (G < 0).',
      'Gradiente geométrico: los pagos varían en una tasa constante g. Cada pago es el anterior multiplicado por (1 + g). Es útil para ingresos o costos que crecen a un porcentaje anual.',
      'También existen gradientes escalonados o irregulares, que no responden a una regla constante. En esos casos conviene descontar cada flujo por separado en lugar de aplicar una fórmula de gradiente.',
    ],
    example:
      'Pagos de $1.000, $1.100, $1.210 y $1.331 forman un gradiente geométrico con g = 10%; $1.000, $1.200, $1.400 y $1.600 forman uno aritmético con G = $200.',
    formula: {
      expression: 'C_G = R · [1 − ((1 + g) ÷ (1 + i))^n] ÷ (i − g)',
      note: 'Válida para i ≠ g. Si la tasa de interés y la de crecimiento coinciden, se usa el caso especial C_G = n · R ÷ (1 + i).',
    },
    formulas: [
      {
        title: 'Gradiente aritmético',
        expression: 'C_A = G · [(1 + i)^n − i·n − 1] ÷ [i²(1 + i)^n]',
        note: 'Los pagos cambian en una cantidad fija G. Es el mismo factor que se usa en el tema de gradientes.',
      },
      {
        title: 'Gradiente geométrico (i ≠ g)',
        expression: 'C_G = R · [1 − ((1 + g) ÷ (1 + i))^n] ÷ (i − g)',
        note: 'Los pagos cambian en un porcentaje constante g. R es el primer pago de la serie.',
      },
      {
        title: 'Caso i = g',
        expression: 'C_G = n · R ÷ (1 + i)',
        note: 'Cuando la tasa de interés y la de crecimiento son iguales, la fórmula general se indetermina y se usa este caso especial.',
      },
      {
        title: 'Clasificación',
        expression: 'G > 0 o g > 0: creciente · G < 0 o g < 0: decreciente',
        note: 'El signo indica si los pagos aumentan o disminuyen período a período.',
      },
    ],
    symbols: [
      {
        symbol: 'G',
        name: 'Gradiente aritmético',
        description: 'La cantidad fija que se suma o se resta a cada pago.',
      },
      {
        symbol: 'g',
        name: 'Gradiente geométrico',
        description: 'La tasa constante a la que crecen o decrecen los pagos. Por ejemplo, 10% = 0,10.',
      },
      {
        symbol: 'R',
        name: 'Primer pago',
        description: 'El importe inicial de la serie, antes de aplicar el crecimiento o decrecimiento.',
      },
      {
        symbol: 'C_A',
        name: 'Valor actual aritmético',
        description: 'El valor presente de un gradiente que cambia en una cantidad fija.',
      },
      {
        symbol: 'C_G',
        name: 'Valor actual geométrico',
        description: 'El valor presente de un gradiente que cambia a una tasa porcentual constante.',
      },
      {
        symbol: 'i',
        name: 'Tasa de interés',
        description: 'La tasa por período que se usa para actualizar los pagos.',
      },
      {
        symbol: 'n',
        name: 'Número de períodos',
        description: 'La cantidad de pagos que componen la serie.',
      },
    ],
    figureLabel: 'El gradiente aritmético suma una cantidad fija; el geométrico multiplica por una tasa',
    illustration: 'compound',
  },
};
