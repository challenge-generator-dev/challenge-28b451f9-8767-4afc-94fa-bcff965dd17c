# Exposición del catálogo de productos a través de endpoints REST

El sistema debe exponer un catálogo de productos a través de endpoints REST. Cada producto tiene un nombre, un precio y una categoría. Los nombres de los productos no pueden ser duplicados y los precios no pueden ser negativos. El sistema debe manejar errores de validación y proporcionar respuestas adecuadas.

## Informacion General

| Campo | Valor |
|-------|-------|
| **Tema** | Construccion de APIs REST con Express |
| **Nivel** | advanced-l2 |
| **Tipo** | practical |
| **Tiempo estimado** | 8 horas |

## Stack

- **Lenguaje:** TypeScript 5.7
- **Framework:** Express 4.21
- **Version:** Node.js 22

## Fases del Reto

### Fase 0: Configuración del Proyecto

**Objetivo:** Tener el proyecto base del reto funcionando en tu máquina: clonar el repositorio, instalar las herramientas y verificar que compila y arranca antes de empezar a practicar.

**Tiempo estimado:** 15-30 minutos

**Instrucciones:**

- Instala las herramientas para ejecutar el proyecto: Node.js 18+ y npm.
- Clona el repositorio del reto (el enlace viene en la entrega del reto y en la sección "Repositorio del Proyecto" del PDF) y ábrelo en tu IDE.
- Instala las dependencias y compila ejecutando `npm install --no-audit --no-fund && npm run build` en la raíz del repositorio.
- Confirma que el comando termina sin errores: el proyecto arranca y sus pruebas corren.
- Ubica los archivos de práctica: son los que contienen `TODO(reto)` (búscalos en el repositorio). Lee el README.md y el AGENTS.md antes de empezar.

**Entregable:** El proyecto compila/arranca sin errores con `npm install --no-audit --no-fund && npm run build`.

<details>
<summary>Pistas de conocimiento</summary>

- Los archivos con `TODO(reto)` son el ejercicio: el resto del repositorio ya está resuelto y no hace falta tocarlo.
- Si el comando de verificación falla, revisa la versión de las herramientas instaladas antes de modificar código.
- AGENTS.md describe el reto, el comando de verificación y las reglas del repositorio.

</details>

### Fase 1: Definición y exposición básica del catálogo

**Objetivo:** Crear endpoints REST para exponer el catálogo de productos.

**Tiempo estimado:** 2 horas

**Instrucciones:**

- Define un endpoint para listar todos los productos.
- Define un endpoint para crear un nuevo producto.

**Entregable:** Dos endpoints REST funcionales para listar y crear productos.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo estructurar la información de los productos.
- Piensa en cómo manejar la creación de productos con nombres duplicados.

</details>

### Fase 2: Validación y manejo de errores

**Objetivo:** Implementar validaciones y manejo de errores en los endpoints.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Agrega validaciones para asegurar que los nombres de los productos no sean duplicados y que los precios no sean negativos.
- Implementa un manejo centralizado de errores para los endpoints.

**Entregable:** Endpoints REST con validaciones y manejo centralizado de errores.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo comunicar los errores al usuario de manera clara.
- Piensa en diferentes tipos de errores que pueden ocurrir y cómo manejarlos.

</details>

### Fase 3: Optimización y refactorización

**Objetivo:** Optimizar y refactorizar el código para mejorar su calidad y mantenibilidad.

**Tiempo estimado:** 3 horas

**Instrucciones:**

- Conservar las rutas, validaciones, códigos de estado y estructura de errores ya aceptados; la refactorización no debe trasladar responsabilidades exclusivas entre piezas.
- Introducir CachingProductRepository como implementación de ProductRepository en la composición de la aplicación, manteniendo ProductService sin conocimiento de la caché.
- Ejecutar los casos de aceptación de la pieza de caché y repetir todos los casos de f1 y f2; los fallos del repositorio delegado deben seguir llegando al manejador centralizado.

**Entregable:** Refactor interno sin cambios del contrato HTTP y optimización de lecturas mediante CachingProductRepository, respaldados por la suite de regresión Jest de f1 y f2.

<details>
<summary>Pistas de conocimiento</summary>

- Considera cómo mejorar la legibilidad y mantenibilidad del código.
- Piensa en patrones de diseño que puedan aplicarse para mejorar el código.

</details>

## Dimensiones Evaluadas

- **queEs**: ¿Qué son los endpoints REST y cuál es su propósito en este sistema?
- **paraQueSirve**: ¿Para qué sirven las validaciones y el manejo de errores en los endpoints REST?
- **comoSeUsa**: ¿Cómo se usan los endpoints REST para interactuar con el catálogo de productos?
- **erroresComunes**: ¿Cuáles son los errores comunes que pueden ocurrir al crear un nuevo producto y cómo se manejan?
- **queDecisionesImplica**: ¿Qué decisiones implica la optimización y refactorización del código de los endpoints REST?

## Criterios de Evaluacion

- Definición y exposición básica del catálogo a través de endpoints REST.
- Implementación de validaciones y manejo centralizado de errores en los endpoints.
- Optimización y refactorización del código para mejorar su calidad y mantenibilidad.

## Mapa de fases

La **Fase 0** es clonar el repositorio, instalar dependencias y correr las pruebas de aceptacion: todas fallan porque la logica de cada pieza esta pendiente.

| Fase | Pieza (skill) | Archivo:simbolo | Criterios | Prueba | Comando |
|------|---------------|-----------------|-----------|--------|---------|
| f1 — Definición y exposición básica del catálogo | Casos de uso del catálogo y control de identidad duplicada | `src/application/services/ProductService.ts:ProductService` | GET /products responde 200 con un arreglo JSON, incluso cuando el catálogo está vacío.; POST /products procesa una entrada válida, responde 201 y devuelve el producto persistido.; Un identificador duplicado produce un conflicto de negocio y no reemplaza el producto existente.; Los casos de uso y el router se prueban con Jest mediante puertos sustituidos, sin una base de datos real. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición básica del catálogo | Implementación de un puerto de persistencia con almacenamiento en memoria | `src/infrastructure/persistence/InMemoryProductRepository.ts:InMemoryProductRepository` | GET /products responde 200 con un arreglo JSON, incluso cuando el catálogo está vacío.; POST /products procesa una entrada válida, responde 201 y devuelve el producto persistido.; Un identificador duplicado produce un conflicto de negocio y no reemplaza el producto existente.; Los casos de uso y el router se prueban con Jest mediante puertos sustituidos, sin una base de datos real. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f1 — Definición y exposición básica del catálogo | Exposición de casos de uso mediante rutas REST y códigos HTTP | `src/infrastructure/http/routes/productRoutes.ts:createProductRouter` | GET /products responde 200 con un arreglo JSON, incluso cuando el catálogo está vacío.; POST /products procesa una entrada válida, responde 201 y devuelve el producto persistido.; Un identificador duplicado produce un conflicto de negocio y no reemplaza el producto existente.; Los casos de uso y el router se prueban con Jest mediante puertos sustituidos, sin una base de datos real. | `src/acceptance/f1.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f1.test.ts` |
| f2 — Validación y manejo de errores | Validación, normalización y rechazo de entradas HTTP | `src/application/validators/ProductValidator.ts:ProductValidator` | Un POST con nombre o precio inválido se detiene antes de invocar el servicio y termina con una respuesta 400 que identifica los campos inválidos.; Un identificador duplicado se traduce en una respuesta 409 sin modificar el catálogo.; Los fallos del repositorio y los errores desconocidos se traducen respectivamente en 503 y 500 mediante un único manejador.; Las respuestas de error tienen una estructura consistente y no exponen stacks, mensajes internos ni secretos.; Todos los handlers delegan sus fallos con next en lugar de construir respuestas de error dispersas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f2 — Validación y manejo de errores | Mapeo centralizado de errores de aplicación a respuestas HTTP seguras | `src/infrastructure/http/middleware/HttpErrorHandler.ts:HttpErrorHandler` | Un POST con nombre o precio inválido se detiene antes de invocar el servicio y termina con una respuesta 400 que identifica los campos inválidos.; Un identificador duplicado se traduce en una respuesta 409 sin modificar el catálogo.; Los fallos del repositorio y los errores desconocidos se traducen respectivamente en 503 y 500 mediante un único manejador.; Las respuestas de error tienen una estructura consistente y no exponen stacks, mensajes internos ni secretos.; Todos los handlers delegan sus fallos con next en lugar de construir respuestas de error dispersas. | `src/acceptance/f2.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f2.test.ts` |
| f3 — Optimización y refactorización | Optimización de lecturas con caché e invalidación por escritura | `src/infrastructure/persistence/CachingProductRepository.ts:CachingProductRepository` | La suite completa de f1 y f2 permanece en verde después de la refactorización.; Dos listados consecutivos sin escrituras intermedias producen una sola lectura en el repositorio delegado.; Después de una creación exitosa, el siguiente listado consulta nuevamente al delegado e incluye el producto nuevo.; Los fallos de lectura o escritura se propagan al manejo centralizado y nunca se almacenan ni se presentan como éxitos. | `src/acceptance/f3.test.ts` | `npx jest --preset ts-jest --runInBand --forceExit src/acceptance/f3.test.ts` |

## Pruebas de aceptacion

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

## Verificacion

El proyecto esta listo para trabajar cuando este comando corre sin errores:

```bash
npm install --no-audit --no-fund && npm run build
```

---

*Reto generado automaticamente por Challenge Generator - Pragma*
