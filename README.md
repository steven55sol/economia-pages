# Economía App

Aplicación web de economía financiera construida con Astro.

## Descripción

Plataforma educativa de matemáticas financieras que incluye:

- **Teoría interactiva** por tema (interés simple, compuesto, descuento, anualidades, gradientes…) con concepto, ejemplo, fórmulas y glosario de símbolos.
- **Secciones por tipo** dentro de un tema: por ejemplo, las 9 clasificaciones de las anualidades (cierta, eventual, anticipada, vencida, inmediata, diferida, simple, general y perpetua).
- **Calculadoras financieras** con pasos de resolución y gráficos.
- **Ejercicios guiados** con precarga automática de datos y navegación prev/next.

## Stack tecnológico

| Tecnología | Versión | Rol |
|---|---|---|
| [Astro](https://astro.build) | `^7.4.7` | Framework SSG |
| Tailwind CSS | `^4.3.5` | Estilos (clases utilitarias) |
| chart.js | `^4.6.1` | Gráficos financieros |
| [KaTeX](https://katex.org) | `^0.19.1` | Renderizado de fórmulas matemáticas en el build (SSG) |
| JavaScript puro | — | Interactividad (sin framework de UI) |
| pnpm | — | Gestor de paquetes |

## Instalación

```bash
pnpm install
```

## Scripts

```bash
pnpm dev       # Servidor de desarrollo (http://localhost:4321)
pnpm build     # Build de producción → dist/
pnpm preview   # Previsualizar el build
pnpm test      # Tests unitarios (node --test)
```

## Estructura

```
src/
├── components/     # Componentes .astro reutilizables
│   ├── Header.astro
│   ├── Catalog.astro
│   ├── Hero.astro
│   ├── MathFormula.astro         # Renderiza LaTeX con KaTeX en el build
│   ├── SimpleInterestCalculator.astro   # Interés simple + fecha focal (simple o compuesta)
│   ├── CompoundFocalCalculator.astro    # Envoltorio de la anterior con focalEngine="compound"
│   ├── CompoundInterestCalculator.astro
│   ├── AnnuityCalculator.astro          # Anualidades vencidas y anticipadas
│   └── DiscountCalculator.astro
├── data/           # Datos estáticos del curso
│   ├── catalog.js           # Unidades y tarjetas del catálogo
│   ├── topics.js            # Teoría: concepto, fórmulas, símbolos y tipos
│   ├── formula-latex.js     # Traducción de expresiones a LaTeX
│   ├── exercises.js         # Ejercicios de interés simple (incluye fecha focal simple)
│   ├── compound-exercises.js
│   ├── compound-focal-exercises.js  # Ecuaciones de valor con interés compuesto
│   ├── annuity-exercises.js         # Anualidades
│   ├── discount-exercises.js
│   └── exercise-catalog.js  # Mapa ejercicio → calculadora → ruta
├── layouts/
│   └── BaseLayout.astro
├── pages/
│   ├── index.astro
│   └── [unit]/
│       ├── [slug].astro              # Páginas de teoría
│       └── ejercicios/
│           └── [slug].astro          # Ejercicios individuales con calculadora
├── scripts/        # Motores de cálculo, gráficos y utilidades
│   ├── finance-utils.js
│   ├── formula-to-latex.js           # Convierte fórmulas de texto a LaTeX
│   ├── math-text.js                  # Renderiza KaTeX en los procedimientos
│   ├── simple-interest.js
│   ├── compound-interest.js
│   ├── annuity.js
│   ├── annuity-timeline.js           # Diagrama SVG de flujos de la anualidad
│   ├── discount.js
│   └── tests/                        # Tests unitarios (node --test)
│       ├── annuity-timeline.test.js  # Diagrama de flujos de anualidades
│       ├── formula-latex.test.js     # Cobertura y validez del LaTeX de teoría
│       ├── formula-to-latex.test.js  # Conversión de fórmulas de ejercicios
│       └── exercise-catalog.test.js  # Integridad del catálogo de ejercicios
└── styles/
    └── global.css  # Tokens de diseño (@theme)
```

## Contenido de teoría

Todo el contenido de las páginas de teoría vive en `src/data/topics.js`, en el objeto `topicContent`, indexado por el slug de cada tarjeta del catálogo.

Cada tema usa estos campos:

| Campo | Descripción |
|---|---|
| `lead` | Entradilla que aparece bajo el título |
| `conceptTitle` | Título de la sección de concepto |
| `whatIs` | Párrafos de explicación |
| `example` | Ejemplo numérico aplicado |
| `formula` | Fórmula principal (resumen) |
| `formulas` | Lista de fórmulas con `title`, `expression`, `simple` (opcional) y `note` |
| `symbols` | Glosario con `symbol`, `name` y `description` |
| `figureLabel` | Texto accesible de la ilustración |
| `illustration` | Tipo de gráfico (`linear`, `compound` o `discount`) |

Los 12 temas del catálogo tienen contenido completo.

### Fórmulas matemáticas con KaTeX

Las fórmulas de teoría se renderizan en el build con **KaTeX**. Las calculadoras, además, renderizan con KaTeX las fórmulas del procedimiento en el navegador (solo en las páginas de ejercicios).

- `src/data/formula-latex.js` traduce cada `expression` de teoría de texto plano a LaTeX. La clave debe coincidir exactamente con la expresión.
- `src/components/MathFormula.astro` convierte el LaTeX a HTML + MathML accesible con `katex.renderToString`.
- `src/scripts/formula-to-latex.js` hace lo mismo para las fórmulas dinámicas de las calculadoras: montos con `$`, comas decimales, `×`, `÷`, `·`, `ⁿ`, logaritmos y palabras como “anual” o “meses”.
- `src/scripts/math-text.js` renderiza los pasos que incluyen fórmulas entre `$$…$$`. `renderStepsList` y los bloques “Fórmula utilizada” usan ese helper.
- `BaseLayout.astro` importa `katex/dist/katex.min.css`.
- Si una expresión de teoría no tiene traducción, se muestra como texto plano con el estilo anterior. Esto se usa a propósito en frases descriptivas como `período de pago = período de capitalización`.
- El campo opcional `simple` agrega una línea **“En simple:”** con la fórmula explicada en palabras, pensada para quien recién empieza.
- El test `formula-latex.test.js` verifica que toda fórmula de teoría tenga traducción y que el LaTeX sea válido; `formula-to-latex.test.js` cubre el conversor de los procedimientos.

### Tipos dentro de un tema

Un tema puede incluir un arreglo opcional `types` para desarrollar variantes con la misma estructura. Hoy se usa en `tipos-de-anualidades` con 9 entradas:

1. Anualidad cierta
2. Anualidad eventual
3. Anualidad anticipada
4. Anualidad vencida
5. Anualidad inmediata
6. Anualidad diferida
7. Anualidad simple
8. Anualidad general
9. Anualidad perpetua

Cada entrada define `id`, `name`, `tagline`, `whatIs`, `example`, `formulas` y `symbols`. Cuando el tema tiene `types`, la página `[unit]/[slug].astro` renderiza la sección **“Tipos de anualidades”** con un índice de anclas y una tarjeta por tipo. Los demás temas no se ven afectados.

Las fórmulas de cada tipo usan la misma estructura que las del tema (`title`, `expression`, `simple`, `note`) y se renderizan con KaTeX.

## Ejercicios y calculadoras

Hay **35 ejercicios** en la unidad 1, generados desde `src/data/exercise-catalog.js`. Cada fuente de datos agrupa los ejercicios de un tema y el campo `page` indica qué calculadora los resuelve:

| Fuente | Calculadora (`page`) | Ejercicios |
|---|---|---|
| `exercises.js` | `interes-simple` | 1–7, 10–12, 16–17 y 29–31 |
| `discount-exercises.js` | `descuento-simple` | 8–9 |
| `compound-exercises.js` | `interes-compuesto` | 13–15, 23–24 y 26–27 |
| `compound-focal-exercises.js` | `interes-compuesto-focal` | 18–20, 25, 28 y 32–33 |
| `annuity-exercises.js` | `anualidades` | 21–22, 34 y 35 |

Los ejercicios nuevos se agregan al final de `unitSources` para no mover las URLs existentes.

`SimpleInterestCalculator.astro` resuelve tanto el interés simple clásico como las **ecuaciones de valor con fecha focal**. La prop `focalEngine` decide el motor de traslado:

| `focalEngine` | Motor | Tasas |
|---|---|---|
| `simple` (por defecto) | `solveFocalSimple` / `buildSimpleTimeline` | anual, mensual o semanal |
| `compound` | `solveFocalDate` / `buildFocalTimeline` | nominal o efectiva anual + capitalización (anual, semestral, bimestral, trimestral, mensual, quincenal, semanal o diaria) |

`CompoundFocalCalculator.astro` es un envoltorio de una línea que pasa `focalEngine="compound"`, para que la página del ejercicio elija la calculadora sin duplicar el componente.

`AnnuityCalculator.astro` resuelve **anualidades simples** con `solveAnnuity`: valor actual (`C`), monto acumulado (`M`) o cuota (`R`) a partir del valor actual, con pagos vencidos o anticipados, a partir del pago periódico `R`, la tasa del período `i` y la cantidad de pagos `n`. Los resultados incluyen un **diagrama SVG de flujos** (`annuity-timeline.js`) con un pago por período y el valor equivalente en el extremo que corresponda.

Los ejercicios con `mode: 'focal'` declaran un objeto `focal` con `focalDate`, `movements` y la tasa (más `rateBasis`/`frequency` en el caso compuesto). Los movimientos con `unknown: true` son la incógnita; si hay **varios**, todos se resuelven con el mismo valor (por ejemplo, dos retiros iguales).

## Rutas generadas (SSG)

| Ruta | Descripción |
|---|---|
| `/` | Página principal con catálogo de temas |
| `/unidad-1/<slug>` | Página de teoría por tema |
| `/unidad-1/ejercicios/ejercicio-<n>` | Ejercicio individual (1–35) |

## Tests

Los tests están en `src/scripts/tests/` y usan `node:test` nativo (sin dependencias extra):

```bash
pnpm test
# → 53 tests, 0 failing
```

Cobertura: `solveExercise` y `solveFocalSimple` (interés simple), `solveCompound` y `solveFocalDate` (interés compuesto), `solveAnnuity` y su diagrama SVG de flujos (anualidades), `solveDiscount` (descuento simple), el mapeo de fórmulas de teoría a LaTeX (`formula-latex`), el conversor de fórmulas de los procedimientos (`formula-to-latex`) y la integridad del catálogo de ejercicios (`exercise-catalog`: numeración, slugs, duplicados y datos mínimos).

## Verificación

```bash
pnpm build   # → 48 páginas generadas
pnpm test    # → 53 tests, 0 failing
```

La página de tipos de anualidades está disponible en:

```text
/unidad-1/tipos-de-anualidades/
```
