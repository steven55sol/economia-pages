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
│   ├── SimpleInterestCalculator.astro
│   ├── CompoundInterestCalculator.astro
│   └── DiscountCalculator.astro
├── data/           # Datos estáticos del curso
│   ├── catalog.js           # Unidades y tarjetas del catálogo
│   ├── topics.js            # Teoría: concepto, fórmulas, símbolos y tipos
│   ├── formula-latex.js     # Traducción de expresiones a LaTeX
│   ├── exercises.js         # Ejercicios de interés simple
│   ├── compound-exercises.js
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
│   ├── simple-interest.js
│   ├── compound-interest.js
│   ├── discount.js
│   └── tests/                        # Tests unitarios (node --test)
│       ├── formula-latex.test.js     # Cobertura y validez del LaTeX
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

Las fórmulas se renderizan en el build con **KaTeX**, así que el visitante no descarga JavaScript de matemáticas.

- `src/data/formula-latex.js` traduce cada `expression` de texto plano a LaTeX. La clave debe coincidir exactamente con la expresión.
- `src/components/MathFormula.astro` convierte el LaTeX a HTML + MathML accesible con `katex.renderToString`.
- `BaseLayout.astro` importa `katex/dist/katex.min.css`.
- Si una expresión no tiene traducción, se muestra como texto plano con el estilo anterior. Esto se usa a propósito en frases descriptivas como `período de pago = período de capitalización`.
- El campo opcional `simple` agrega una línea **“En simple:”** con la fórmula explicada en palabras, pensada para quien recién empieza.
- El test `formula-latex.test.js` verifica que toda fórmula matemática tenga traducción y que el LaTeX sea válido.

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

## Rutas generadas (SSG)

| Ruta | Descripción |
|---|---|
| `/` | Página principal con catálogo de temas |
| `/unidad-1/<slug>` | Página de teoría por tema |
| `/unidad-1/ejercicios/ejercicio-<n>` | Ejercicio individual (1–16) |

## Tests

Los tests están en `src/scripts/tests/` y usan `node:test` nativo (sin dependencias extra):

```bash
pnpm test
# → 18 tests, 0 failing
```

Cobertura: `solveExercise` (interés simple), `solveCompound` (interés compuesto), `solveDiscount` (descuento simple) y el mapeo de fórmulas a LaTeX (`formula-latex`).

## Verificación

```bash
pnpm build   # → 28 páginas generadas
pnpm test    # → 18 tests, 0 failing
```

La página de tipos de anualidades está disponible en:

```text
/unidad-1/tipos-de-anualidades/
```
