# Economía App

Aplicación web de economía financiera construida con Astro.

## Descripción

Plataforma educativa de matemáticas financieras que incluye:

- **Teoría interactiva** por tema (interés simple, compuesto, descuento, anualidades, gradientes…)
- **Calculadoras financieras** con pasos de resolución y gráficos
- **Ejercicios guiados** con precarga automática de datos y navegación prev/next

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
├── data/           # Datos estáticos: catálogo, ejercicios, temas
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
