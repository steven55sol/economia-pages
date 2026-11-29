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
│   │   ├── CompoundInterestCalculator.astro
│   │   ├── DiscountCalculator.astro
│   │   └── SimpleInterestCalculator.astro
│   ├── data/                    # Datos estáticos del catálogo y ejercicios
│   │   ├── catalog.js           # Tarjetas de temas (12 tarjetas)
│   │   ├── compound-exercises.js # Ejercicios de interés compuesto
│   │   ├── discount-exercises.js # Ejercicios de descuento simple
│   │   ├── exercise-catalog.js  # Mapa de ejercicios → calculadora → ruta
│   │   ├── exercises.js         # Ejercicios de interés simple (10 ejercicios)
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
│   │   ├── calculator-ui.js     # Helpers DOM compartidos (renderTable, createErrorManager…)
│   │   ├── chart-base.js        # Configuración base de Chart.js (applyDefaults, CHART_COLORS…)
│   │   ├── simple-interest.js   # Motor de cálculo de interés simple + re-exports de finance-utils
│   │   ├── compound-interest.js # Motor de cálculo de interés compuesto
│   │   ├── discount.js          # Motor de cálculo de descuento simple
│   │   ├── simple-interest-charts.js   # Gráficos del calculador de interés simple
│   │   ├── compound-interest-charts.js # Gráficos del calculador de interés compuesto
│   │   ├── discount-charts.js          # Gráficos del calculador de descuento
│   │   ├── financial-timeline.js       # Diagrama SVG de línea de tiempo financiera
│   │   └── tests/               # Tests unitarios (node --test)
│   │       ├── simple-interest.test.js
│   │       ├── compound-interest.test.js
│   │       └── discount.test.js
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

Hay tres calculadoras financieras, cada una un componente `.astro`:

| Componente | Calculadora | Función de cálculo |
|---|---|---|
| `SimpleInterestCalculator.astro` | Interés simple | `solveExercise` / `solveFocalSimple` |
| `CompoundInterestCalculator.astro` | Interés compuesto | `solveCompound` / `solveFocalDate` |
| `DiscountCalculator.astro` | Descuento simple | `solveDiscount` |

### Props de las calculadoras

Todas las calculadoras aceptan estas props opcionales para el modo ejercicio:

| Prop | Tipo | Descripción |
|---|---|---|
| `exerciseId` | `string` | ID del ejercicio a precargar (ej.: `'ejercicio-1'`) |
| `exerciseTitle` | `string` | Título que se muestra en el encabezado del ejercicio |
| `showSelector` | `boolean` | Si `false`, oculta el selector de ejercicios (modo foco) |

Cuando `exerciseId` está definido, la calculadora lee `root.dataset.initialExercise` y `root.dataset.exerciseTitle` para precargar los datos del ejercicio sin intervención del usuario.

## Rutas de ejercicios

Los ejercicios se generan estáticamente desde `src/data/exercise-catalog.js`:

- **16 ejercicios** en total, agrupados en 3 calculadoras.
- Rutas: `/unidad-1/ejercicios/ejercicio-1` … `/unidad-1/ejercicios/ejercicio-16`.
- La página `[unit]/ejercicios/[slug].astro` selecciona la calculadora correcta según `exercise.page`.

## Scripts

```bash
pnpm dev       # Servidor de desarrollo
pnpm build     # Build de producción (28 páginas)
pnpm preview   # Previsualizar el build
pnpm test      # Tests unitarios (node --test)
```

## Tests unitarios

Los tests se ubican en `src/scripts/tests/` y usan `node:test` y `node:assert` nativos (sin dependencias extra).

Cubren:

- `simple-interest.test.js` — 8 casos de `solveExercise` (Ej 1–7 + validación de errores)
- `compound-interest.test.js` — 4 casos de `solveCompound` (Ej 1–3 + validación de errores)
- `discount.test.js` — 4 casos de `solveDiscount` (Ej 1–2, verificación cruzada + validación de errores)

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
