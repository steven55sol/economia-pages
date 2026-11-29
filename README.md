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
│   ├── SimpleInterestCalculator.astro
│   ├── CompoundInterestCalculator.astro
│   └── DiscountCalculator.astro
├── data/           # Datos estáticos del curso
│   ├── catalog.js           # Unidades y tarjetas del catálogo
│   ├── topics.js            # Teoría: concepto, fórmulas, símbolos y tipos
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
| `formulas` | Lista de fórmulas con `title`, `expression` y `note` |
| `symbols` | Glosario con `symbol`, `name` y `description` |
| `figureLabel` | Texto accesible de la ilustración |
| `illustration` | Tipo de gráfico (`linear`, `compound` o `discount`) |

Los 12 temas del catálogo tienen contenido completo.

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
# → 16 tests, 0 failing
```

Cobertura: `solveExercise` (interés simple), `solveCompound` (interés compuesto), `solveDiscount` (descuento simple).

## Verificación

```bash
pnpm build   # → 28 páginas generadas
pnpm test    # → 16 tests, 0 failing
```

La página de tipos de anualidades está disponible en:

```text
/unidad-1/tipos-de-anualidades/
```
