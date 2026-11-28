const firstPartialGroups = [
  {
    id: 'interes-simple',
    title: 'Interés simple',
    description: 'Interés, descuento, líneas de tiempo y ecuaciones de valor sin capitalización.',
    cards: [
      {
        slug: 'interes-simple',
        title: 'Interés simple',
        description: 'El interés se calcula siempre sobre el capital inicial.',
        icon: 'percent',
        accent: 'ochre',
      },
      {
        slug: 'descuento-simple',
        title: 'Descuento simple',
        description: 'Se calcula sobre el valor nominal para obtener el valor actual.',
        icon: 'tag',
        accent: 'sky',
      },
      {
        slug: 'diagrama-de-tiempo',
        title: 'Diagrama de tiempo',
        description: 'Ubicá capitales, pagos y fechas en un mismo eje antes de calcular.',
        icon: 'timeline',
        accent: 'emerald',
      },
      {
        slug: 'ecuaciones-equivalentes',
        title: 'Ecuaciones equivalentes',
        description: 'Dos tasas son equivalentes cuando producen el mismo resultado en el mismo plazo.',
        icon: 'exchange',
        accent: 'emerald',
      },
      {
        slug: 'ecuaciones-de-valor',
        title: 'Ecuaciones de valor',
        description: 'Compará obligaciones y pagos en distintas fechas usando una fecha focal.',
        icon: 'scale',
        accent: 'sky',
      },
    ],
  },
  {
    id: 'interes-compuesto',
    title: 'Interés compuesto',
    description: 'Los intereses se capitalizan y las tasas se comparan en términos efectivos.',
    cards: [
      {
        slug: 'interes-compuesto',
        title: 'Interés compuesto',
        description: 'El interés se suma al capital y genera nuevos intereses.',
        icon: 'trend',
        accent: 'emerald',
      },
      {
        slug: 'tasas-equivalentes',
        title: 'Tasas equivalentes, efectiva y nominal',
        description: 'Convertí tasas nominales, efectivas y de período para poder compararlas.',
        icon: 'exchange',
        accent: 'ochre',
      },
      {
        slug: 'ecuaciones-de-valor-equivalente',
        title: 'Ecuaciones de valor equivalente',
        description: 'Reemplazá un conjunto de pagos por otro de igual valor en una fecha.',
        icon: 'scale',
        accent: 'sky',
      },
    ],
  },
  {
    id: 'anualidades',
    title: 'Anualidades',
    description: 'Series de pagos iguales y periódicos durante un plazo determinado.',
    cards: [
      {
        slug: 'anualidades',
        title: 'Anualidades',
        description: 'Pagos iguales y periódicos: valor actual, valor futuro y renta.',
        icon: 'calendar',
        accent: 'ochre',
      },
      {
        slug: 'tipos-de-anualidades',
        title: 'Tipos de anualidades',
        description: 'Vencidas, anticipadas, diferidas y perpetuas.',
        icon: 'layers',
        accent: 'emerald',
      },
    ],
  },
  {
    id: 'gradientes',
    title: 'Gradientes',
    description: 'Series de pagos que cambian en cada período, en forma creciente o decreciente.',
    cards: [
      {
        slug: 'gradientes',
        title: 'Gradientes',
        description: 'Pagos que cambian en cada período: valor actual y valor futuro.',
        icon: 'trend',
        accent: 'emerald',
      },
      {
        slug: 'tipos-de-gradientes',
        title: 'Tipos de gradientes',
        description: 'Aritméticos y geométricos, crecientes y decrecientes.',
        icon: 'layers',
        accent: 'sky',
      },
    ],
  },
];

export const units = [
  {
    id: '1',
    label: 'Unidad 1',
    subtitle: 'Temas incluidos en el primer parcial',
    slug: 'unidad-1',
    groups: firstPartialGroups,
    cards: firstPartialGroups.flatMap((group) => group.cards),
  },
  { id: '2', label: 'Unidad 2', slug: 'unidad-2', groups: [], cards: [] },
  { id: '3', label: 'Unidad 3', slug: 'unidad-3', groups: [], cards: [] },
];
