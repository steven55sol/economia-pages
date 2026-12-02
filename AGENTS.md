# economía-app

Aplicación web de economía construida con Astro.

## Tecnología

- **Astro** (`^7.4.7`) — framework de sitio estático (SSG).
- **JavaScript puro** — sin TypeScript, sin React/Vue/Svelte ni otros frameworks de UI.
- **Tailwind CSS v4** — sistema de estilos del proyecto (tokens de diseño en `src/styles/global.css`).
- **chart.js** (`^4.6.1`) — gráficos financieros (única excepción a la regla de no librerías; ya instalado).
- **KaTeX** (`^0.19.1`) — renderizado de fórmulas matemáticas en el build (SSG, sin JavaScript en el cliente).
- **pnpm** — gestor de paquetes (`pnpm-lock.yaml`).

### Reglas de dependencias

- **No instales frameworks ni librerías.**
- No agregues React, Vue, Svelte, Solid, Preact, etc.
- No agregues librerías de UI, estado, animación, iconos ni utilidades externas.
- La interactividad se hace con JavaScript puro dentro de `<script>` en los componentes `.astro`.
- Los estilos se hacen con clases de Tailwind CSS.
- Antes de agregar cualquier dependencia, consulta con el usuario.
- `chart.js` ya está instalado y es el único gráfico permitido; no lo reemplaces.
- `katex` ya está instalado y es la única librería permitida para fórmulas matemáticas; no la reemplaces.

## Estructura del proyecto

```
economia-app/
├── public/                      # Archivos estáticos servidos tal cual
│   ├── favicon.svg
│   └── favicon.ico
├── src/
│   ├── components/              # Componentes .astro reutilizables
│   │   ├── Catalog.astro        # Catálogo de tarjetas de temas
│   │   ├── Header.astro         # Cabecera con menú acordeón accesible
│   │   ├── Hero.astro           # Sección hero de la página principal
│   │   ├── AnnuityCalculator.astro # Anualidades vencidas y anticipadas
│   │   ├── CompoundInterestCalculator.astro
│   │   ├── CompoundFocalCalculator.astro # Envoltorio: fecha focal con interés compuesto
│   │   ├── DiscountCalculator.astro
│   │   └── SimpleInterestCalculator.astro # Interés simple + fecha focal (simple o compuesta)
│   ├── data/                    # Datos estáticos del catálogo y ejercicios
│   │   ├── annuity-exercises.js # Ejercicios de anualidades
│   │   ├── catalog.js           # Tarjetas de temas (12 tarjetas)
│   │   ├── compound-exercises.js # Ejercicios de interés compuesto
│   │   ├── compound-focal-exercises.js # Ecuaciones de valor con interés compuesto
│   │   ├── discount-exercises.js # Ejercicios de descuento simple
│   │   ├── exercise-catalog.js  # Mapa de ejercicios → calculadora → ruta
│   │   ├── exercises.js         # Ejercicios de interés simple (12 ejercicios)
│   │   └── topics.js            # Contenido teórico de los temas
│   ├── layouts/
│   │   └── BaseLayout.astro     # Layout base: <html>, <head>, Header, <slot />
│   ├── pages/                   # Rutas derivadas del nombre del archivo
│   │   ├── index.astro          # Página principal (/)
│   │   └── [unit]/
│   │       ├── [slug].astro     # Páginas de teoría (/unidad-1/interes-simple)
│   │       └── ejercicios/
│   │           └── [slug].astro # Ejercicios individuales (/unidad-1/ejercicios/ejercicio-1)
│   ├── scripts/                 # Lógica financiera y helpers
│   │   ├── finance-utils.js     # Utilidades compartidas de formato, parseo y fechas
│   │   ├── formula-to-latex.js  # Convierte fórmulas de texto plano a LaTeX
│   │   ├── math-text.js         # Renderiza KaTeX en los procedimientos ($$…$$)
│   │   ├── calculator-ui.js     # Helpers DOM compartidos (renderTable, createErrorManager…)
│   │   ├── chart-base.js        # Configuración base de Chart.js (applyDefaults, CHART_COLORS…)
│   │   ├── simple-interest.js   # Motor de cálculo de interés simple + re-exports de finance-utils
│   │   ├── compound-interest.js # Motor de cálculo de interés compuesto
│   │   ├── annuity.js           # Motor de cálculo de anualidades
│   │   ├── discount.js          # Motor de cálculo de descuento simple
│   │   ├── simple-interest-charts.js   # Gráficos del calculador de interés simple
│   │   ├── compound-interest-charts.js # Gráficos del calculador de interés compuesto
│   │   ├── discount-charts.js          # Gráficos del calculador de descuento
│   │   ├── financial-timeline.js       # Diagrama SVG de línea de tiempo financiera
│   │   ├── annuity-timeline.js         # Diagrama SVG de flujos de una anualidad
│   │   └── tests/               # Tests unitarios (node --test)
│   │       ├── simple-interest.test.js
│   │       ├── compound-interest.test.js
│   │       ├── annuity.test.js
│   │       ├── annuity-timeline.test.js
│   │       ├── discount.test.js
│   │       ├── exercise-catalog.test.js
│   │       ├── formula-latex.test.js
│   │       └── formula-to-latex.test.js
│   └── styles/
│       └── global.css           # Tokens de diseño (@theme) y estilos base
├── AGENTS.md                    # Instrucciones para agentes
├── astro.config.mjs             # Configuración de Astro
├── package.json                 # Scripts y dependencias
├── pnpm-lock.yaml               # Lockfile de pnpm
├── README.md
└── tsconfig.json                # Config base de Astro (no implica usar TypeScript)
```

### Dónde va cada cosa

- `src/pages/` — una página por archivo; la ruta se deriva del nombre del archivo.
  - `index.astro` → `/`
  - `[unit]/[slug].astro` → `/unidad-1/interes-simple` (páginas de teoría)
  - `[unit]/ejercicios/[slug].astro` → `/unidad-1/ejercicios/ejercicio-1` (ejercicios individuales)
- `public/` — assets estáticos referenciados desde la raíz (`/favicon.svg`). No se procesan.
- `src/components/` — componentes `.astro` reutilizables.
- `src/layouts/` — `BaseLayout.astro` envuelve todas las páginas.
- `src/styles/` — CSS global y tokens de Tailwind v4.
- `src/scripts/` — JavaScript puro compartido (motores de cálculo, utilidades, gráficos, tests).
- `src/data/` — datos estáticos del catálogo y ejercicios.
- `src/assets/` — imágenes que deban ser optimizadas por Astro.
- `astro.config.mjs` — configuración de Astro (integraciones, opciones de build).

## Calculadoras

Hay cuatro componentes de calculadora, cada uno un `.astro`:

| Componente | Calculadora | Función de cálculo |
|---|---|---|
| `SimpleInterestCalculator.astro` | Interés simple | `solveExercise` / `solveFocalSimple` |
| `CompoundInterestCalculator.astro` | Interés compuesto | `solveCompound` |
| `CompoundFocalCalculator.astro` | Ecuaciones de valor con interés compuesto | `solveFocalDate` (vía `SimpleInterestCalculator`) |
| `AnnuityCalculator.astro` | Anualidades (vencidas y anticipadas) | `solveAnnuity` |
| `DiscountCalculator.astro` | Descuento simple | `solveDiscount` |

`SimpleInterestCalculator.astro` resuelve las ecuaciones de valor con fecha focal usando dos motores posibles, elegidos con la prop `focalEngine`:

| `focalEngine` | Motor | Tasas que muestra |
|---|---|---|
| `simple` (por defecto) | `solveFocalSimple` / `buildSimpleTimeline` | anual, mensual o semanal |
| `compound` | `solveFocalDate` / `buildFocalTimeline` | nominal o efectiva anual + capitalización (anual, semestral, bimestral, trimestral, mensual, quincenal, semanal o diaria) |

`CompoundFocalCalculator.astro` es un envoltorio mínimo (`<SimpleInterestCalculator {...props} focalEngine="compound" />`) para que la página del ejercicio elija la calculadora sin duplicar el componente.

`AnnuityCalculator.astro` calcula el valor actual (`C`), el monto acumulado (`M`) o la cuota (`R`) de una anualidad simple. Para `C` y `M` parte del pago `R`; para `R` parte del valor actual `C` (por ejemplo, el saldo de un crédito). En todos los casos usa la tasa del período `i`, la cantidad de pagos `n` y el momento de los pagos (`vencida` o `anticipada`). Los resultados se acompañan de un diagrama SVG de flujos (`annuity-timeline.js`): una flecha por pago y una flecha azul para `C` (hoy) o `M` (al final).

### Fórmulas de los procedimientos con KaTeX

- Los motores marcan las fórmulas de los pasos con `$$…$$`, por ejemplo `` `Fórmula: $$ ${formula.expression} $$.` ``.
- `src/scripts/math-text.js` toma esos segmentos, los convierte con `formulaToLatex` y los renderiza con `katex.renderToString`.
- `renderStepsList` (en `calculator-ui.js`) y los bloques “Fórmula utilizada” usan `renderMathText` / `setMathBlock`.
- `src/scripts/formula-to-latex.js` entiende montos con `$`, coma decimal, `×`, `÷`, `·`, `−`, superíndices `ⁿ`, exponentes `^(…)`, `ln` y palabras en español (las pasa a `\text{}`).
- La teoría se sigue renderizando en el build (SSG). KaTeX en el cliente se carga solo en las páginas de calculadoras.

### Props de las calculadoras

Todas las calculadoras aceptan estas props opcionales para el modo ejercicio:

| Prop | Tipo | Descripción |
|---|---|---|
| `exerciseId` | `string` | ID del ejercicio a precargar (ej.: `'ejercicio-1'`) |
| `exerciseTitle` | `string` | Título que se muestra en el encabezado del ejercicio |
| `showSelector` | `boolean` | Si `false`, oculta el selector de ejercicios (modo foco) |
| `focalEngine` | `'simple' \| 'compound'` | Solo en `SimpleInterestCalculator`: motor de la fecha focal |

Cuando `exerciseId` está definido, la calculadora lee `root.dataset.initialExercise` y `root.dataset.exerciseTitle` para precargar los datos del ejercicio sin intervención del usuario.

## Rutas de ejercicios

Los ejercicios se generan estáticamente desde `src/data/exercise-catalog.js`:

- **35 ejercicios** en total, agrupados en 5 páginas de calculadora (`interes-simple`, `descuento-simple`, `interes-compuesto`, `interes-compuesto-focal` y `anualidades`).
- Rutas: `/unidad-1/ejercicios/ejercicio-1` … `/unidad-1/ejercicios/ejercicio-35`.
- La página `[unit]/ejercicios/[slug].astro` selecciona la calculadora correcta según `exercise.page`.

| Fuente | `page` | Ejercicios |
|---|---|---|
| `exercises.js` | `interes-simple` | 1–7, 10–12, 16–17, 29–31 |
| `discount-exercises.js` | `descuento-simple` | 8–9 |
| `compound-exercises.js` | `interes-compuesto` | 13–15, 23–24, 26–27 |
| `compound-focal-exercises.js` | `interes-compuesto-focal` | 18–20, 25, 28, 32–33 |
| `annuity-exercises.js` | `anualidades` | 21–22, 34, 35 |

Los ejercicios con `mode: 'focal'` declaran un objeto `focal` (`focalDate`, `movements`, tasa y, en el caso compuesto, `rateBasis`/`frequency`). Los movimientos con `unknown: true` son la incógnita: puede haber una o varias (por ejemplo, dos retiros iguales) y todas se resuelven con el mismo valor.

> Al agregar ejercicios nuevos, sumalos al final de `unitSources` para no cambiar las URLs existentes.

## Scripts

```bash
pnpm dev       # Servidor de desarrollo
pnpm build     # Build de producción (48 páginas)
pnpm preview   # Previsualizar el build
pnpm test      # Tests unitarios (node --test)
```

## Tests unitarios

Los tests se ubican en `src/scripts/tests/` y usan `node:test` y `node:assert` nativos (sin dependencias extra).

Cubren:

- `simple-interest.test.js` — 13 casos de `solveExercise` y `solveFocalSimple` (Ej 1–7, Ej 11–12, Ej 29–31 + validación de errores)
- `compound-interest.test.js` — 15 casos de `solveCompound` y `solveFocalDate` (Ej 1–3, ecuaciones de valor 4–6, Ej 23–28 y 32–33 + validación de errores)
- `annuity.test.js` — 7 casos de `solveAnnuity` (Ej 1–4 del motor y Ej 34–35: valor actual, monto, cuota, vencida y anticipada, tasa cero + validación de errores)
- `annuity-timeline.test.js` — 3 casos del diagrama SVG (pagos vencidos y anticipados, rotulación de C/M y caso sin datos)
- `discount.test.js` — 4 casos de `solveDiscount` (Ej 1–2, verificación cruzada + validación de errores)
- `exercise-catalog.test.js` — 6 casos de integridad del catálogo (conteo, numeración, slugs, duplicados, páginas válidas, configuración focal)
- `formula-latex.test.js` — 2 casos (cobertura y validez del LaTeX de teoría)
- `formula-to-latex.test.js` — 3 casos (conversión de montos, logaritmos y validez del LaTeX en KaTeX)

Total: **53 tests**.

Ejecutar manualmente:

```bash
node --test src/scripts/tests/*.test.js
```

## Development

### Servidor de desarrollo

```bash
# En background (recomendado):
astro dev --background

# Administrar el servidor background:
astro dev stop
astro dev status
astro dev logs
```

### Node.js en Windows (fnm)

El proyecto usa **fnm** para gestionar versiones de Node. Si `node` no está en el PATH del entorno actual, agrégalo manualmente:

```powershell
$env:PATH = "C:\Users\Alex\AppData\Roaming\fnm\node-versions\v24.22.3\installation;$env:PATH"
```

> Los comandos `pnpm build`, `pnpm test` y `node --test ...` requieren que `node` esté en el PATH.

## Módulos compartidos

| Archivo | Propósito |
|---|---|
| `finance-utils.js` | Fuente única de verdad para `parseNumber`, formatters, helpers de fecha |
| `chart-base.js` | Registro y configuración base de Chart.js (aún no consumido por los charts) |
| `calculator-ui.js` | Helpers DOM compartidos (aún no consumido por los componentes) |

`simple-interest.js` importa de `finance-utils.js` para uso interno y re-exporta los mismos símbolos para que otros módulos (como `discount.js`) puedan importar de un solo lugar.

## Convenciones de código

- Todos los textos de interfaz están en español.
- Los comentarios en JS están en español.
- No usar `style=` inline; solo clases de Tailwind.
- No agregar `type="text/javascript"` ni `defer`/`async` a los `<script>` de Astro (Astro los gestiona).
- Mantener todos los comentarios y docstrings existentes al editar código.

## Cambios realizados

### Sesión 1 (baseline)

- Configuración inicial del proyecto con Astro + Tailwind CSS v4 + chart.js.

### Sesión 2

- **BaseLayout**: creado `src/layouts/BaseLayout.astro`; `index.astro` y todas las páginas lo usan.
- **Header**: reescrito `src/components/Header.astro` con menú acordeón accesible (Escape para cerrar, click-outside para cerrar).
- **Ruta de ejercicios**: creada `src/pages/[unit]/ejercicios/[slug].astro` con navegación prev/next y breadcrumb.
- **Props de calculadoras**: las tres calculadoras aceptan `exerciseId`, `exerciseTitle`, `showSelector`.
- **Módulos compartidos**: creados `finance-utils.js`, `chart-base.js` y `calculator-ui.js`.
- **Tests unitarios**: 16 tests cubriendo los tres motores de cálculo (interés simple, compuesto, descuento).
- **AGENTS.md** y **README.md**: actualizados para reflejar la estructura real del proyecto.

### Sesión 3

- **Contenido de temas**: completados los 7 temas del catálogo que no tenían entrada en `src/data/topics.js` (`diagrama-de-tiempo`, `tasas-equivalentes`, `ecuaciones-de-valor-equivalente`, `anualidades`, `tipos-de-anualidades`, `gradientes`, `tipos-de-gradientes`) con concepto, ejemplo, fórmulas y glosario de símbolos.
- **Tipos de anualidades**: agregado un arreglo `types` en `topics.js` con las 9 clasificaciones (cierta, eventual, anticipada, vencida, inmediata, diferida, simple, general y perpetua). Cada una incluye concepto, ejemplo, fórmulas y significado de sus símbolos.
- **Renderizador de temas**: `src/pages/[unit]/[slug].astro` ahora muestra una sección "Tipos de anualidades" cuando el tema define `types`, con índice de anclas y tarjetas por tipo.
- **Verificación**: `pnpm build` genera 28 páginas y `pnpm test` mantiene 16/16 tests pasando.

### Sesión 4

- **Ejercicios nuevos (4)**: agregados al final del catálogo para no mover las URLs existentes.
  - Ej. 16: valor presente con interés simple (`ejercicio-11` en `exercises.js`).
  - Ej. 17: ecuación de valor con interés simple y fecha focal al mes 3 (`ejercicio-12`).
  - Ej. 18: ecuación de valor equivalente con interés compuesto, 24% nominal mensual (Digna Abreu).
  - Ej. 19: ecuación de valor equivalente con interés compuesto, 54% nominal diario.
- **Datos**: creado `src/data/compound-focal-exercises.js`; `exercise-catalog.js` ahora expone 19 ejercicios y usa `slice(7, 10)` para no duplicar los ejercicios 8–10.
- **Calculadora de fecha focal**: `SimpleInterestCalculator.astro` acepta `focalEngine` (`simple` | `compound`), muestra los controles de tipo de tasa y capitalización solo cuando corresponde y despacha a `solveFocalSimple` o `solveFocalDate`.
- **Envoltorio**: creado `CompoundFocalCalculator.astro` (`focalEngine="compound"`).
- **Línea de tiempo**: `financial-timeline.js` entiende las direcciones `capitalización` y `descuento` del motor compuesto.
- **Fórmulas**: agregadas las traducciones LaTeX faltantes en `formula-latex.js`.
- **Tests**: nuevos casos para los ejercicios 11–12 y 4–5 focales, más `exercise-catalog.test.js` (integridad del catálogo). Total: **28 tests**.
- **Verificación**: `pnpm build` genera 32 páginas y `pnpm test` pasa 28/28.

### Sesión 5

- **Ejercicios nuevos (3)**: agregados al final del catálogo para conservar las URLs anteriores.
  - Ej. 20: ecuación de valor con interés compuesto y tasa quincenal (Pedro Olivo, dos retiros iguales).
  - Ej. 21: valor actual de una anualidad anticipada (computadora a crédito).
  - Ej. 22: monto acumulado de una anualidad anticipada (ahorros mensuales).
- **Anualidades**: creado `src/scripts/annuity.js` (`solveAnnuity` para valor actual y monto, vencidas y anticipadas), `src/components/AnnuityCalculator.astro` y `src/data/annuity-exercises.js`.
- **Varias incógnitas**: `solveFocalDate` y `solveFocalSimple` ahora resuelven cualquier cantidad de movimientos con `unknown: true` usando el mismo valor `X` (dividiendo por la suma de los factores en la fecha focal). La interfaz de fecha focal permite marcar varias incógnitas.
- **Capitalización quincenal**: agregada a `CAPITALIZATION` en `compound-interest.js` (24 períodos por año, base 360).
- **Catálogo**: `exercise-catalog.js` incluye la fuente `anualidades`; la página de ejercicios monta `AnnuityCalculator` cuando `exercise.page === 'anualidades'`.
- **Tests**: nuevo `annuity.test.js` (5 casos), caso del Ej. 6 compuesto y actualización de `exercise-catalog.test.js`. Total: **34 tests**.
- **Verificación**: `pnpm build` genera 35 páginas y `pnpm test` pasa 34/34.

### Sesión 6

- **Ejercicios nuevos (3)**: agregados al final del catálogo para conservar las URLs anteriores.
  - Ej. 23: valor futuro de $1.500 al 1,5% efectivo mensual durante 8 meses (`M ≈ $1.689,74`).
  - Ej. 24: valor actual de $4.800 a 12 meses al 1,2% mensual (`C ≈ $4.159,83`).
  - Ej. 25: ecuación de valor con fecha focal al mes 6; deudas de $2.500 hoy y $1.800 a 4 meses, pagos de $2.000 hoy y $X a 6 meses al 1,8% mensual (`X ≈ $2.421,87`).
- **Tasa efectiva por período**: los ejercicios 23–25 usan `rateBasis: 'efectiva_periodo'` con `frequency: 'mensual'`, así que la tasa se toma directamente por mes (no se divide entre 12).
- **Datos**: agregados `ejercicio-4` y `ejercicio-5` en `compound-exercises.js` y `ejercicio-7` en `compound-focal-exercises.js`. `exercise-catalog.js` usa `slice(0, 3)` en las fuentes originales y agrega las nuevas al final (`unitSources`) para no mover las URLs.
- **KaTeX en los procedimientos**: creado `src/scripts/formula-to-latex.js` (conversor de texto plano a LaTeX) y `src/scripts/math-text.js` (`renderMath`, `renderMathText`, `setMathBlock`). Los motores marcan las fórmulas con `$$…$$`; `renderStepsList` y los bloques “Fórmula utilizada” las renderizan con KaTeX en el cliente.
- **Tests**: 3 casos nuevos en `compound-interest.test.js` (Ej 23–25) y `formula-to-latex.test.js` (3 casos). Total: **40 tests**.
- **Verificación**: `pnpm build` genera 38 páginas y `pnpm test` pasa 40/40.

### Sesión 7

- **Ejercicios nuevos (3)**: agregados al final del catálogo para conservar las URLs anteriores.
  - Ej. 26: comparación de dos ofertas ($3.600 hoy vs. $4.000 a 9 meses al 1,1% mensual); se calcula el valor actual de la oferta B (`C ≈ $3.624,93`) y se concluye que B es mayor (diferencia ≈ $24,93).
  - Ej. 27: tasa efectiva mensual de una inversión de $2.200 que llega a $2.600 en 10 meses (`i ≈ 1,6846%`).
  - Ej. 28: línea de tiempo de una deuda con tres pagos ($700 a 2 meses, $900 a 5 meses y $1.100 a 8 meses); valor equivalente en el mes 8 al 1% mensual (`X ≈ $2.770,34`).
- **Tasa objetivo (`target: 'i'`)**: el Ej. 27 es el primer ejercicio de interés compuesto precargado que resuelve la tasa; la calculadora deja vacío el campo `i` y muestra el resultado como tasa efectiva por período.
- **Valor equivalente con fecha focal**: el Ej. 28 marca el pago único del mes 8 como incógnita, con los tres pagos como obligaciones. La página muestra la línea de tiempo generada por `buildFocalTimeline` y la tabla de traslados.
- **Datos**: agregados `ejercicio-6` y `ejercicio-7` en `compound-exercises.js`, y `ejercicio-8` en `compound-focal-exercises.js` (fecha focal 29/08/2026, base 360). `exercise-catalog.js` mantiene los `slice()` y suma las nuevas fuentes al final.
- **Tests**: 3 casos nuevos en `compound-interest.test.js` (Ej 26–28). Total: **43 tests**.
- **Verificación**: `pnpm build` genera 41 páginas y `pnpm test` pasa 43/43.

### Sesión 8

- **Ejercicios nuevos (3)**: agregados al final del catálogo para conservar las URLs anteriores.
  - Ej. 29: tasa anual de interés simple de $110.000 que producen $39.875 en 2 años y 5 meses (`i = 15% anual`).
  - Ej. 30: valor presente de $1.500 a 9 meses al 6% simple anual (`C ≈ $1.435,41`).
  - Ej. 31: saldo y interés neto al 9 de mayo de los depósitos de Adriana, con i = 12,48% simple anual (`saldo ≈ $16.125,91`; interés neto ≈ `$625,91`).
- **Datos**: agregados `ejercicio-13`, `ejercicio-14` (modo normal) y `ejercicio-15` (modo focal) en `exercises.js`; las nuevas fuentes se suman al final de `unitSources` para no mover las URLs.
- **Fecha focal simple**: el Ej. 31 replica el esquema de la página 12 (depósitos como inversiones, retiro como pago y saldo como recepción incógnita), con base comercial de 360 días (145, 101 y 59 días hasta el 9 de mayo).
- **Fórmulas**: los pasos del Ej. 29 (`i = I ÷ (C × n)`) y del Ej. 31 se renderizan con KaTeX; se revisaron 21 fórmulas sin errores.
- **Tests**: 3 casos nuevos en `simple-interest.test.js` (Ej 29–31). Total: **46 tests**.
- **Verificación**: `pnpm build` genera 44 páginas y `pnpm test` pasa 46/46.

### Sesión 9

- **Ejercicio nuevo (1)**: gradiente aritmético de mantenimiento (1.000 USD al final del año 1, +200 anual durante 5 años, tasa 10% anual). Valor actual ≈ **$5.163,15**.
- **Modelado**: se resolvió con el motor de fecha focal compuesta (`mode: 'focal'`), con los cinco pagos como egresos y el valor actual como inversión incógnita en la fecha focal. La página muestra la línea de tiempo con los pagos crecientes y la tabla de descuento.
- **Datos**: `ejercicio-9` en `compound-focal-exercises.js`, con tasa `efectiva_anual`, `frequency: 'anual'` y base 360 (pagos a 360, 720, 1080, 1440 y 1800 días). Nueva fuente `gradientes` al final de `unitSources`.
- **Tests**: 1 caso nuevo en `compound-interest.test.js` (Ej 32). Total: **47 tests**.
- **Verificación**: `pnpm build` genera 45 páginas y `pnpm test` pasa 47/47.

### Sesión 10

- **Ejercicio nuevo (1)**: variante del Ej. 32 con el enunciado de la empresa tecnológica y sus equipos informáticos. Mismos desembolsos (1.000, 1.200, 1.400, 1.600 y 1.800 USD) y misma tasa (10% efectivo anual), así que el valor actual vuelve a ser **≈ $5.163,15**.
- **Decisión**: se conserva el Ej. 32 (mantenimiento) y se agrega el Ej. 33 como página independiente, a pedido del usuario, para que el listado refleje ambos enunciados.
- **Datos**: `ejercicio-10` en `compound-focal-exercises.js`, con la misma estructura de fecha focal (base 360) y una nueva fuente `gradientes` al final de `unitSources`.
- **Tests**: 1 caso nuevo en `compound-interest.test.js` (Ej 33). Total: **48 tests**.
- **Verificación**: `pnpm build` genera 46 páginas y `pnpm test` pasa 48/48.

### Sesión 11

- **Ejercicio nuevo (1)**: ahorro para una laptop con 24 depósitos mensuales vencidos de $300 al 9% nominal anual capitalizable mensualmente. Monto acumulado **$7.856,54**, total depositado $7.200 e interés ganado **$656,54**.
- **Anualidad cierta y vencida**: la tasa nominal se convierte a periódica (i = 9% ÷ 12 = 0,75% mensual) y se usa `M = R × [(1 + i)^n − 1] ÷ i`.
- **Datos**: `ejercicio-3` en `annuity-exercises.js`; como `ExerciseCatalog` consumía el arreglo completo, la fuente original de anualidades pasa a `annuityExercises.slice(0, 2)` y el Ej. 34 se agrega en una fuente nueva al final de `unitSources` para conservar las URLs 21–22.
- **Tests**: 1 caso nuevo en `annuity.test.js` (Ej 34: M, total depositado e interés). Total: **49 tests**.
- **Verificación**: `pnpm build` genera 47 páginas y `pnpm test` pasa 49/49. Las fórmulas del procedimiento renderizan en KaTeX sin errores y la página precarga R = 300, i = 0,75, n = 24 con modalidad vencida.

### Sesión 12

- **Ejercicio nuevo (1)**: crédito de auto de $18.000 con 20% de enganche ($3.600) y saldo de $14.400 financiado en 36 mensualidades vencidas al 12% nominal anual capitalizable mensualmente (i = 1% mensual). Cuota **$478,29**, total pagado **$17.218,30** e interés total **$2.818,30**.
- **Motor de anualidades**: `solveAnnuity` ahora acepta `target: 'R'` para despejar la cuota a partir del valor actual `C` (`R = C × i ÷ [1 − (1 + i)^−n]`), con el mismo tratamiento de anualidad vencida/anticipada. Se agregó `R` a `ANNUITY_TARGETS` y se ajustó la tabla pago por pago para descontar los pagos cuando el objetivo es `R`.
- **Calculadora**: `AnnuityCalculator.astro` incorpora el campo `C` y el botón "Pago periódico"; el campo que actúa como incógnita se deshabilita y, al calcular, se completa con el valor resuelto. La fuente original de anualidades sigue en `annuityExercises.slice(0, 2)` y el Ej. 35 se agrega en una fuente nueva al final de `unitSources` para conservar las URLs 21–22 y 34.
- **Tests**: 1 caso nuevo en `annuity.test.js` (Ej 35: R, C, total pagado e interés). Total: **50 tests**.
- **Verificación**: `pnpm build` genera 48 páginas y `pnpm test` pasa 50/50. La página precarga C = 14.400, i = 1, n = 36 y modalidad vencida; la suma de la tabla de pagos descontados coincide con el saldo financiado y las fórmulas renderizan sin errores de KaTeX.

### Sesión 13

- **Diagrama de flujos de anualidades**: nuevo `src/scripts/annuity-timeline.js` que genera un SVG con un pago por período (flechas hacia abajo), el eje de períodos y el valor equivalente (flecha hacia arriba): `C` hoy para los objetivos `C` y `R`, o `M` al final para el objetivo `M`.
- **Integración**: `AnnuityCalculator.astro` muestra el diagrama en la tarjeta "Diagrama de flujos" dentro de los resultados. Aplica a todos los ejercicios de anualidades (21, 22, 34 y 35) y se actualiza al calcular.
- **Escalabilidad**: con muchas cuotas (24 o 36) se rotulan los períodos cada 2 o 3 y las flechas se mantienen legibles; el SVG usa `min-w-[680px]` con scroll horizontal en pantallas chicas.
- **Tests**: nuevo `annuity-timeline.test.js` (pagos vencidos/anticipados, rótulos de `C`/`M` y caso sin datos). Total: **53 tests**.
- **Verificación**: `pnpm test` pasa 53/53 y `pnpm build` genera 48 páginas.
