// Tests de integridad del catálogo de ejercicios.
// Se ejecutan con: node --test src/scripts/tests/exercise-catalog.test.js

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { exerciseUnits, exerciseTopicsByUnit } from '../../data/exercise-catalog.js';
import { simpleInterestExercises } from '../../data/exercises.js';
import { discountExercises } from '../../data/discount-exercises.js';
import { compoundInterestExercises } from '../../data/compound-exercises.js';
import { compoundFocalExercises } from '../../data/compound-focal-exercises.js';
import { annuityExercises } from '../../data/annuity-exercises.js';

// Páginas de calculadora que puede resolver un ejercicio.
const VALID_PAGES = new Set([
  'interes-simple',
  'descuento-simple',
  'interes-compuesto',
  'interes-compuesto-focal',
  'anualidades',
]);

describe('catálogo de ejercicios', () => {
  const list = exerciseUnits['1'] ?? [];

  it('incluye exactamente los ejercicios de las cinco fuentes', () => {
    const expected =
      simpleInterestExercises.length +
      discountExercises.length +
      compoundInterestExercises.length +
      compoundFocalExercises.length +
      annuityExercises.length;

    assert.equal(
      list.length,
      expected,
      `El catálogo tiene ${list.length} ejercicios y las fuentes suman ${expected}`
    );
  });

  it('numera y genera slugs de forma consecutiva desde 1', () => {
    list.forEach((exercise, index) => {
      assert.equal(exercise.number, index + 1, 'La numeración debe ser consecutiva');
      assert.equal(exercise.slug, `ejercicio-${index + 1}`, 'El slug debe derivar del número');
      assert.equal(exercise.title, `Ejercicio ${index + 1}`);
    });
  });

  it('no repite ningún objeto de ejercicio (evita duplicados por índices)', () => {
    const seen = new Set();
    list.forEach((exercise) => {
      const key = `${exercise.page}:${exercise.id}`;
      assert.equal(seen.has(key), false, `Ejercicio duplicado: ${key}`);
      seen.add(key);
    });
  });

  it('cada ejercicio apunta a una calculadora válida y tiene los datos mínimos', () => {
    list.forEach((exercise) => {
      assert.ok(VALID_PAGES.has(exercise.page), `Página desconocida: ${exercise.page}`);
      assert.ok(exercise.topicId, `Falta topicId en ${exercise.slug}`);
      assert.ok(exercise.topic, `Falta topic en ${exercise.slug}`);
      assert.ok(exercise.statement, `Falta statement en ${exercise.slug}`);
      assert.match(exercise.href, /^\/unidad-1\/ejercicios\/ejercicio-\d+$/);
    });
  });

  it('los ejercicios de fecha focal declaran su configuración focal', () => {
    list
      .filter((exercise) => exercise.mode === 'focal')
      .forEach((exercise) => {
        assert.ok(exercise.focal, `Falta focal en ${exercise.slug}`);
        assert.ok(exercise.focal.focalDate, `Falta focalDate en ${exercise.slug}`);
        assert.ok(Array.isArray(exercise.focal.movements), `Faltan movimientos en ${exercise.slug}`);
        const unknowns = exercise.focal.movements.filter((movement) => movement.unknown);
        assert.ok(unknowns.length >= 1, `${exercise.slug} debe tener al menos una incógnita`);
        // Todas las incógnitas de un ejercicio se resuelven con el mismo valor.
        const unknownSides = new Set(unknowns.map((movement) => movement.type));
        assert.equal(
          unknownSides.size,
          1,
          `${exercise.slug}: todas las incógnitas deben ser del mismo tipo`
        );
      });
  });

  it('resume los temas sin perder ejercicios', () => {
    const topics = exerciseTopicsByUnit['1'] ?? [];
    const total = topics.reduce((sum, topic) => sum + topic.count, 0);
    assert.equal(total, list.length);
  });
});
