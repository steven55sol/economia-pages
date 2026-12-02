import { units } from './catalog.js';
import { simpleInterestExercises } from './exercises.js';
import { discountExercises } from './discount-exercises.js';
import { compoundInterestExercises } from './compound-exercises.js';
import { compoundFocalExercises } from './compound-focal-exercises.js';
import { annuityExercises } from './annuity-exercises.js';

const unitSlugs = Object.fromEntries(units.map((unit) => [unit.id, unit.slug]));

// Cada fuente agrupa los ejercicios de un tema. `page` indica en qué página
// vive la calculadora que resuelve ese ejercicio.
const unitSources = {
  '1': [
    {
      topicId: 'interes-simple',
      topic: 'Interés simple',
      page: 'interes-simple',
      exercises: simpleInterestExercises.slice(0, 5),
    },
    {
      topicId: 'ecuaciones-equivalentes',
      topic: 'Ecuaciones equivalentes',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[5]],
    },
    {
      topicId: 'descuento-simple',
      topic: 'Descuento simple',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[6]],
    },
    {
      topicId: 'descuento-simple',
      topic: 'Descuento simple',
      page: 'descuento-simple',
      exercises: discountExercises,
    },
    {
      topicId: 'ecuaciones-de-valor',
      topic: 'Ecuaciones de valor',
      page: 'interes-simple',
      exercises: simpleInterestExercises.slice(7, 10),
    },
    {
      topicId: 'interes-compuesto',
      topic: 'Interés compuesto',
      page: 'interes-compuesto',
      // Los ejercicios 23–24 se agregan al final para no mover las URLs.
      exercises: compoundInterestExercises.slice(0, 3),
    },
    {
      topicId: 'interes-simple',
      topic: 'Interés simple',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[10]],
    },
    {
      topicId: 'ecuaciones-de-valor',
      topic: 'Ecuaciones de valor',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[11]],
    },
    {
      topicId: 'ecuaciones-de-valor-equivalente',
      topic: 'Ecuaciones de valor equivalente',
      page: 'interes-compuesto-focal',
      // El ejercicio 25 se agrega al final para no mover las URLs.
      exercises: compoundFocalExercises.slice(0, 3),
    },
    {
      topicId: 'anualidades',
      topic: 'Anualidades',
      page: 'anualidades',
      // El ejercicio 34 se agrega al final para no mover las URLs.
      exercises: annuityExercises.slice(0, 2),
    },
    {
      topicId: 'interes-compuesto',
      topic: 'Interés compuesto',
      page: 'interes-compuesto',
      exercises: [compoundInterestExercises[3], compoundInterestExercises[4]],
    },
    {
      topicId: 'ecuaciones-de-valor-equivalente',
      topic: 'Ecuaciones de valor equivalente',
      page: 'interes-compuesto-focal',
      exercises: [compoundFocalExercises[3]],
    },
    {
      topicId: 'interes-compuesto',
      topic: 'Interés compuesto',
      page: 'interes-compuesto',
      exercises: [compoundInterestExercises[5], compoundInterestExercises[6]],
    },
    {
      topicId: 'ecuaciones-de-valor-equivalente',
      topic: 'Ecuaciones de valor equivalente',
      page: 'interes-compuesto-focal',
      exercises: [compoundFocalExercises[4]],
    },
    {
      topicId: 'interes-simple',
      topic: 'Interés simple',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[12], simpleInterestExercises[13]],
    },
    {
      topicId: 'ecuaciones-de-valor',
      topic: 'Ecuaciones de valor',
      page: 'interes-simple',
      exercises: [simpleInterestExercises[14]],
    },
    {
      topicId: 'gradientes',
      topic: 'Gradientes',
      page: 'interes-compuesto-focal',
      exercises: [compoundFocalExercises[5]],
    },
    {
      topicId: 'gradientes',
      topic: 'Gradientes',
      page: 'interes-compuesto-focal',
      exercises: [compoundFocalExercises[6]],
    },
    {
      topicId: 'anualidades',
      topic: 'Anualidades',
      page: 'anualidades',
      exercises: [annuityExercises[2]],
    },
    {
      topicId: 'anualidades',
      topic: 'Anualidades',
      page: 'anualidades',
      exercises: [annuityExercises[3]],
    },
  ],
};

const buildExercises = (unitId, sources) => {
  let number = 0;

  return sources.flatMap((source) =>
    source.exercises.map((exercise) => {
      number += 1;
      const slug = `ejercicio-${number}`;

      return {
        ...exercise,
        number,
        title: `Ejercicio ${number}`,
        slug,
        topic: source.topic,
        topicId: source.topicId,
        page: source.page,
        href: `/${unitSlugs[unitId]}/ejercicios/${slug}`,
      };
    })
  );
};

const buildTopics = (sources) => {
  const seen = new Map();

  sources.forEach((source) => {
    if (!seen.has(source.topicId)) {
      seen.set(source.topicId, {
        id: source.topicId,
        label: source.topic,
        count: 0,
      });
    }

    seen.get(source.topicId).count += source.exercises.length;
  });

  return [...seen.values()];
};

export const exerciseUnits = Object.fromEntries(
  Object.entries(unitSources).map(([unitId, sources]) => [
    unitId,
    buildExercises(unitId, sources),
  ])
);

export const exerciseTopicsByUnit = Object.fromEntries(
  Object.entries(unitSources).map(([unitId, sources]) => [
    unitId,
    buildTopics(sources),
  ])
);
