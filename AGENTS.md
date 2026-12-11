# AGENTS.md

Instrucciones para el agente de IA que abra este repositorio (Claude Code, Cursor, Codex, Copilot, Gemini). Se cargan solas: no hay que pegar nada en ningun chat.

## Que es este repositorio

Es el codigo base de un reto de aprendizaje de Pragma: **Exposición del catálogo de productos a través de endpoints REST**.

| | |
|---|---|
| Tema | Construccion de APIs REST con Express |
| Nivel | advanced-l2 |
| Chapter | Backend |
| Especialidad | Node |
| Stack | TypeScript 5.7 / Express 4.21 |
| Patron arquitectonico | Arquitectura hexagonal por capas con dominio, aplicación e infraestructura; adaptadores HTTP y de persistencia en memoria, decorador de caché y composición de dependencias en app.ts |
| Tiempo estimado | 8 horas |

## Receta del stack

Esqueleto obligatorio:

- `package.json y tsconfig.json en la raiz`
- `src/main.ts como bootstrap`
- `src/domain con entidades y puertos`
- `src/application con casos de uso`
- `src/infrastructure con repositorios y controller`
- `Express como framework (vinculante: no mezcles otro framework del mismo ecosistema)`

Trampas conocidas:

- No inventes versiones de npm. Usa rango con caret (`^5.7.2`) sobre una version que exista, o deja que el paquete la resuelva. Una version inexistente (ej. `@types/react-router-dom@6.19.0`) hace fallar `npm install` con ETARGET y el proyecto no instala.
- Los paquetes `@types/*` solo hacen falta para librerias que no traen sus propios tipos. React Router, NestJS y Prisma ya los traen: agregar `@types/` de esos rompe o sobra.
- El `tsconfig.json` es obligatorio: sin el, `tsc` no sabe que compilar.

Dependencias:

- class-validator 0.15.1
- express 4.22.3
- tsx 4.23.15
- @types/express 4.17.25
- @types/node 22.20.5
- typescript 5.7.3
- jest 29.7.0
- ts-jest 29.2.5
- @types/jest 29.5.14

## Tu tarea

Dejar este proyecto en estado **verificable**: que el comando de verificacion corra sin errores. Escribi los archivos en disco, en este repositorio. No generes ZIPs ni archivos adjuntos.

En orden:

1. Corre `npm install --no-audit --no-fund && npm run build` y mira que falla.
2. Completa lo que falte de la lista de abajo: manifiesto de dependencias, punto de entrada, capa de interfaz y las capas del patron declarado.
3. Arregla SOLO los errores que impiden compilar o arrancar.
4. Volve a correr `npm install --no-audit --no-fund && npm run build` hasta que pase.
5. Pará ahí.

## Regla dura: las fases son trabajo del humano

**PROHIBIDO implementar los entregables de las fases.** El valor del reto esta en que la persona los resuelva. Tu trabajo es que tenga un proyecto que arranca; el hueco pedagogico se queda como esta.

No resuelvas nada de esto:

- **Fase 1 — Definición y exposición básica del catálogo**: Dos endpoints REST funcionales para listar y crear productos.
- **Fase 2 — Validación y manejo de errores**: Endpoints REST con validaciones y manejo centralizado de errores.
- **Fase 3 — Optimización y refactorización**: Refactor interno sin cambios del contrato HTTP y optimización de lecturas mediante CachingProductRepository, respaldados por la suite de regresión Jest de f1 y f2.

Distincion operativa:

- **Arreglar** (si): import faltante, tipo que no existe, dependencia sin declarar, error de sintaxis, archivo referenciado que no existe.
- **No tocar** (no): logica de negocio incompleta, validaciones ausentes, secretos hardcodeados, APIs deprecadas que funcionan, concurrencia insegura, patrones mejorables. Eso es lo que la persona tiene que encontrar.

## Superficie de practica (NO completes)

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs. No toques la logica que el reto pide completar.

- [ ] `src/application/services/ProductService.ts` — La pieza p1 (Casos de uso del catálogo y control de identidad duplicada, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/InMemoryProductRepository.ts` — La pieza p2 (Implementación de un puerto de persistencia con almacenamiento en memoria, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/routes/productRoutes.ts` — La pieza p3 (Exposición de casos de uso mediante rutas REST y códigos HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/application/validators/ProductValidator.ts` — La pieza p4 (Validación, normalización y rechazo de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/http/middleware/HttpErrorHandler.ts` — La pieza p5 (Mapeo centralizado de errores de aplicación a respuestas HTTP seguras, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- [ ] `src/infrastructure/persistence/CachingProductRepository.ts` — La pieza p6 (Optimización de lecturas con caché e invalidación por escritura, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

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

## Pruebas de aceptacion y ubicacion de la logica

Las pruebas de aceptacion (columna "Prueba" de la tabla) son de **solo lectura**: definen que significa "listo". No las edites, no las borres y no les agregues `skip`; lo que se resuelve es el codigo de cada pieza.

La logica de cada pieza va en su archivo; no la muevas a otro.

## Lo que falta y tenes que completar

### 1. Referencias colgando (4)

Salieron de un analisis estatico del codigo que SI esta en el repo. Cada una rompe la compilacion:

- [ ] `src/acceptance/f1.test.ts` — `ProductServicePort.list`
      Se invoca `list` sobre `ProductServicePort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/acceptance/f1.test.ts` — `ProductServicePort.create`
      Se invoca `create` sobre `ProductServicePort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/app.ts` — `Response.status`
      Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- [ ] `src/app.ts` — `Response.json`
      Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

### Presentes (25)

- `package.json`
- `tsconfig.json`
- `src/domain/models/Product.ts`
- `src/application/dto/CreateProductInput.ts`
- `src/application/dto/UpdateProductInput.ts`
- `src/domain/ports/ProductRepository.ts`
- `src/application/ports/ProductServicePort.ts`
- `src/application/ports/RequestValidator.ts`
- `src/application/services/ProductService.ts`
- `src/infrastructure/persistence/InMemoryProductRepository.ts`
- `src/infrastructure/http/routes/productRoutes.ts`
- `src/application/validators/ProductValidator.ts`
- `src/infrastructure/http/middleware/HttpErrorHandler.ts`
- `src/infrastructure/persistence/CachingProductRepository.ts`
- `src/acceptance/f1.test.ts`
- `src/acceptance/f2.test.ts`
- `src/acceptance/f3.test.ts`
- `src/domain/errors/ValidationError.ts`
- `src/domain/errors/ConflictError.ts`
- `src/domain/errors/RepositoryError.ts`
- `src/domain/errors/NotFoundError.ts`
- `src/infrastructure/http/models/HttpErrorResponse.ts`
- `src/app.ts`
- `src/server.ts`
- `src/main.ts`

### Capas del patron declarado

Son las capas que la propuesta arquitectonica plantea, marcadas segun existan hoy en el repo. Orientan donde poner el codigo nuevo; no son una condicion para compilar.

- `src` (presente)
- `src/domain` (presente)
- `src/domain/models` (presente)
- `src/domain/ports` (presente)
- `src/domain/errors` (presente)
- `src/application` (presente)
- `src/application/dto` (presente)
- `src/application/ports` (presente)
- `src/application/services` (presente)
- `src/application/validators` (presente)
- `src/infrastructure` (presente)
- `src/infrastructure/persistence` (presente)
- `src/infrastructure/http` (presente)
- `src/infrastructure/http/models` (presente)
- `src/infrastructure/http/routes` (presente)
- `src/infrastructure/http/middleware` (presente)

## Verificacion

```bash
npm install --no-audit --no-fund && npm run build
```

El comando tiene que pasar SIN implementar los archivos de la superficie de practica: solo andamiaje.

Ese comando pasando es la definicion de "terminado" para vos.

## Convenciones que tenes que respetar

- Un solo ecosistema: no declares librerias de otro lenguaje ni mezcles gestores de paquetes.
- Toda libreria que uses tiene que estar declarada en el manifiesto de dependencias.
- Todo import declarado tiene que usarse; todo tipo usado tiene que existir o venir de una dependencia declarada.
- El patron es **Arquitectura hexagonal por capas con dominio, aplicación e infraestructura; adaptadores HTTP y de persistencia en memoria, decorador de caché y composición de dependencias en app.ts**: los contratos (interfaces, puertos) los define la capa interna y los implementa la externa, nunca al revés.
- Los archivos que crees llevan implementacion real, no stubs: sin `TODO`, sin cuerpos vacios, sin `// getters y setters`.

## Contexto del candidato

Sirve para calibrar el nivel del codigo, no para resolver las fases.

- Perfil: Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2
- Brecha que el reto ataca: Construir endpoints REST con validacion y manejo de errores
- Mision: Exponer el catalogo de productos

---

*Generado por Challenge Generator — Pragma. `README.md` tiene el enunciado completo del reto para la persona. `PROMPT_MEJORA.md` es la variante para pegar en un chat, si se prefiere ese flujo.*
