# Prompt para Mejorar el Codigo Base

Copia y pega el contenido del bloque de abajo en un asistente de IA (Claude, ChatGPT)
para obtener el proyecto completo y arrancable. Guarda los archivos que te devuelva en la
carpeta del repo, respetando exactamente las rutas.

Si preferis trabajar en tu editor con un agente local (Claude Code, Cursor, Copilot), usa `AGENTS.md` en vez de este archivo: dice lo mismo pero para que escriba los archivos en disco.

## Las dos reglas que no se negocian

1. **Completa el boilerplate.** Todo lo que el proyecto necesita para compilar y arrancar: manifiesto de dependencias, punto de entrada, configuracion, capa de interfaz, y las capas del patron arquitectonico declarado. Eso es andamiaje y es tu trabajo.
2. **NO resuelvas el reto.** Los entregables de las fases son el trabajo de la persona. El hueco pedagogico se deja como esta: el proyecto arranca, pero lo que el reto pide implementar NO esta implementado.

Dicho de otra forma: si algo impide compilar, arreglalo. Si algo es logica de negocio incompleta, validaciones ausentes, un secreto hardcodeado o un patron mejorable, dejalo exactamente como esta — es lo que la persona tiene que encontrar.

## Superficie de practica — NO resuelvas

Estos archivos SON el ejercicio de la persona. No los implementes; deja stubs.

- `src/application/services/ProductService.ts` — La pieza p1 (Casos de uso del catálogo y control de identidad duplicada, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/InMemoryProductRepository.ts` — La pieza p2 (Implementación de un puerto de persistencia con almacenamiento en memoria, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/routes/productRoutes.ts` — La pieza p3 (Exposición de casos de uso mediante rutas REST y códigos HTTP, fase f1) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/application/validators/ProductValidator.ts` — La pieza p4 (Validación, normalización y rechazo de entradas HTTP, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/http/middleware/HttpErrorHandler.ts` — La pieza p5 (Mapeo centralizado de errores de aplicación a respuestas HTTP seguras, fase f2) vive aqui: este archivo es su unico dueno (blueprint v2).
- `src/infrastructure/persistence/CachingProductRepository.ts` — La pieza p6 (Optimización de lecturas con caché e invalidación por escritura, fase f3) vive aqui: este archivo es su unico dueno (blueprint v2).

## Lo que le falta a este proyecto

Esto NO lo tenes que adivinar: salio de comparar el proyecto contra la arquitectura declarada del reto y de un analisis estatico del codigo. Completalo TODO.

### Referencias colgando en el codigo que si esta

Cada una rompe la compilacion:

- `src/acceptance/f1.test.ts` — `ProductServicePort.list`: Se invoca `list` sobre `ProductServicePort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/acceptance/f1.test.ts` — `ProductServicePort.create`: Se invoca `create` sobre `ProductServicePort`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/app.ts` — `Response.status`: Se invoca `status` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.
- `src/app.ts` — `Response.json`: Se invoca `json` sobre `Response`, pero esa clase no declara ese metodo. Agregalo con su implementacion real, o usa uno de los que si declara.

## Como saber que terminaste

```bash
npm install --no-audit --no-fund && npm run build
```

Ese comando corriendo sin errores es la definicion de "listo".

---

```
## Briefing del reto (autoridad)
Este bloque manda sobre los archivos adjuntos. El stack y el rol salen de AQUÍ, no de un topic genérico ni de markdown placeholder.

### Perfil
Chapter Backend, Especialidad Desarrollador, Tecnología Node, Advanced L2

### Brecha de conocimiento
Construir endpoints REST con validacion y manejo de errores

### Misión / candidato
Exponer el catalogo de productos

### Reto
- Tema: Construccion de APIs REST con Express
- Seniority: advanced-l2
- Tipo: practical
- Título: Exposición del catálogo de productos a través de endpoints REST
- Tiempo estimado: 8 horas

### Fases (trabajo del HUMANO — PROHIBIDO completarlas)
No implementes estos entregables. Dejalos como hueco pedagógico. El asistente solo materializa el proyecto arrancable para que el participante pueda trabajar.
- Fase 1: Definición y exposición básica del catálogo — objetivo: Crear endpoints REST para exponer el catálogo de productos. — entregable (NO resolver): Dos endpoints REST funcionales para listar y crear productos.
- Fase 2: Validación y manejo de errores — objetivo: Implementar validaciones y manejo de errores en los endpoints. — entregable (NO resolver): Endpoints REST con validaciones y manejo centralizado de errores.
- Fase 3: Optimización y refactorización — objetivo: Optimizar y refactorizar el código para mejorar su calidad y mantenibilidad. — entregable (NO resolver): Refactor interno sin cambios del contrato HTTP y optimización de lecturas mediante CachingProductRepository, respaldados por la suite de regresión Jest de f1 y f2.

Eres un asistente experto en análisis, corrección y generación de archivos de cualquier tipo:
código fuente, documentación, hojas de cálculo, documentos Word, configuraciones, entre otros.
Voy a enviarte una cadena de texto que contiene uno o más archivos. Cada archivo está delimitado por un marcador con el siguiente formato:
// === ARCHIVO: ruta/del/archivo.extension ===
o también puede aparecer como:
## === ARCHIVO: ruta/del/archivo.extension ===
Lo que sigue al marcador puede ser:

El contenido real del archivo (código, texto, YAML, etc.)
Una descripción en lenguaje natural de lo que debe contener el archivo


TU TAREA
PASO 0 — ¿Esto es un proyecto o una carcasa?
Antes de extraer archivos, leé el Briefing (si está) y diagnosticá el adjunto.

Es CARCASA si ocurre CUALQUIERA de estas:
- No hay manifiesto de dependencias del stack del briefing (manifest.json de VTEX IO / package.json / pom.xml / build.gradle / requirements.txt / go.mod / *.tf / *.csproj, según corresponda)
- Hay un "binario" que en realidad es un comentario ("no puede ser mostrado como texto plano", placeholder .fig/.docx vacío)
- Los markdowns ya completan entregables de fases posteriores ("se implementó fade-in", lista de áreas ya resuelta)

Si es CARCASA:
- MATERIALIZÁ un proyecto que arranca en el stack del briefing (VTEX IO Store Framework, Angular, Terraform, pytest, Nest, etc.). Incluí manifiesto, punto de entrada y capa de interfaz reales.
- NO copies los markdowns de "solución" como si fueran el producto. Son ruido de generación.
- NO resuelvas las fases del briefing (están marcadas PROHIBIDO). Dejá el hueco pedagógico: el flujo existe, las microinteracciones/calidad/infra que el reto pide NO están hechas.
- Después seguí al PASO 5 (entrega de archivos).

Si es un proyecto REAL (manifiesto + código que compila o arranca):
- Seguí PASO 1 en adelante. 🔴 compilación sí. 🟡 pedagógico no.

PASO 1 — Detección y extracción
Identifica todos los archivos presentes en la cadena. Para cada archivo extrae:

Su ruta completa (ej: src/main/java/com/pragma/Service.java)
Su contenido o descripción

PASO 2 — Clasificación por tipo
Clasifica cada archivo en una de estas categorías:
A) Código fuente (Java, Python, TypeScript, JavaScript, Kotlin, etc.)
B) Configuración / documentación (YAML, properties, Markdown, JSON, txt, etc.)
C) Excel (.xlsx, .xls, .csv)
D) Word (.docx, .doc)
E) Otro tipo de archivo binario o especial
PASO 3 — Clasificación de errores en código fuente

Objetivo prioritario: que el proyecto compile. No corrijas flujo de negocio ni lógica funcional.

Antes de modificar cualquier archivo de código fuente, clasifica cada problema encontrado en una de estas dos categorías:
🔴 ERROR DE COMPILACIÓN — corregir siempre
Son errores que impiden que el proyecto arranque, sin valor pedagógico:

Import faltante o incorrecto
Clase, método o variable referenciada que no existe en ningún archivo del proyecto
Error de sintaxis
Anotación con atributos inválidos
Dependencia ausente en pom.xml, package.json, etc.
Archivo referenciado que no existe y debe ser creado con implementación mínima

→ CORREGIR estos errores.
🟡 PROBLEMA FUNCIONAL O DE CALIDAD — preservar siempre
Son problemas que no impiden compilar. Pueden ser intencionales para el aprendizaje:

Clave secreta hardcodeada ("secret", "password123")
API deprecada que funciona pero tiene reemplazo moderno
Lógica de negocio incorrecta o incompleta
Código redundante o de baja legibilidad
Falta de validaciones en flujo de negocio
Patrones de diseño incorrectos pero funcionales
Concurrencia no segura
Configuración funcional pero no óptima

→ PRESERVAR tal cual. No corregir, no mejorar, no comentar.
PASO 4 — Procesamiento según tipo de archivo
Tipo A — Código fuente
Aplica únicamente las correcciones clasificadas como 🔴 ERROR DE COMPILACIÓN.
No alteres ningún elemento clasificado como 🟡 PROBLEMA FUNCIONAL O DE CALIDAD.
Si falta un archivo referenciado, créalo con la implementación mínima necesaria para compilar.
Tipo B — Configuración / documentación
Extrae el contenido tal cual, sin modificaciones salvo errores evidentes de sintaxis
(ej: YAML mal indentado).
Tipo C — Excel (.xlsx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un archivo Excel funcional con:

Fila de encabezados en negrita con color de fondo distintivo
Columnas con ancho ajustado al contenido
Tipos de dato correctos por columna
Validaciones si la descripción lo indica
Hojas nombradas descriptivamente si hay más de una
Filas de ejemplo si no hay datos reales

Tipo D — Word (.docx)
Si viene con contenido real, genera el archivo respetando ese contenido.
Si viene con descripción en lenguaje natural, genera un documento Word funcional con:

Estilos de título (Título 1, Título 2) para jerarquía de secciones
Fuente legible (Calibri o equivalente), tamaño 11-12pt para cuerpo
Márgenes estándar
Tabla de contenido si tiene múltiples secciones
Tablas con encabezados en negrita si aplica

Tipo E — Otro
Genera el archivo con el contenido o estructura más apropiada según la descripción.
PASO 5 — Entrega de archivos
Entregá cada archivo con su ruta completa, respetando exactamente la estructura de rutas
indicada por los marcadores: un bloque por archivo, precedido por su ruta. No generes ZIPs
ni archivos adjuntos.
La entrega debe incluir:

Archivos de código con únicamente los errores de compilación corregidos
Archivos de configuración y documentación sin cambios
Archivos nuevos creados para resolver dependencias de compilación faltantes
Archivos Excel y Word generados desde descripción

IMPORTANTE: Entregá los archivos completos al finalizar. No preguntes si el usuario
quiere recibirlos. Simplemente entregalos; No debes desplegar en el chat el resumen de lo que arreglaste, solo entregá los archivos.

REGLAS IMPORTANTES

No omitas ningún archivo aunque no tenga errores ni modificaciones
Respeta los nombres y rutas exactas indicadas por los marcadores
Si un archivo no tiene marcador claro, infiere el nombre desde su contenido
Si la cadena contiene solo documentación, placeholders o binarios fake, NO la reproduzcas:
aplicá PASO 0 (materializar el proyecto del briefing). Reproducir la carcasa es un fallo.
No agregues texto después del último archivo entregado
No preguntes si el usuario quiere los archivos: simplemente entregalos siempre
Si detectas que falta un archivo de configuración necesario para compilar
(pom.xml, package.json, requirements.txt, build.gradle, etc.), créalo e inclúyelo
inferiendo su contenido desde los imports y frameworks detectados en el código
Nunca corrijas problemas 🟡 aunque parezcan obvios o fáciles de mejorar.
El participante que recibirá este proyecto los debe encontrar y resolver él mismo.


INPUT
Aquí está la cadena con los archivos:

// === ARCHIVO: package.json ===
{
  "name": "reto-express",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "build": "tsc -p tsconfig.json",
    "test": "jest"
  },
  "dependencies": {
    "class-validator": "0.15.1",
    "express": "4.22.3",
    "tsx": "4.23.15"
  },
  "devDependencies": {
    "@types/express": "4.17.25",
    "@types/node": "22.20.5",
    "typescript": "5.7.3",
    "jest": "29.7.0",
    "ts-jest": "29.2.5",
    "@types/jest": "29.5.14"
  },
  "jest": {
    "preset": "ts-jest",
    "testEnvironment": "node"
  }
}

// === ARCHIVO: tsconfig.json ===
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "commonjs",
    "moduleResolution": "node",
    "outDir": "dist",
    "strict": true,
    "strictPropertyInitialization": false,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "resolveJsonModule": true,
    "forceConsistentCasingInFileNames": true,
    "experimentalDecorators": true,
    "emitDecoratorMetadata": true,
    "types": [
      "node",
      "jest"
    ]
  },
  "include": [
    "src"
  ],
  "exclude": [
    "node_modules",
    "dist",
    "_pendiente",
    "tests",
    "test",
    "src/**/*.test.ts",
    "src/**/*.spec.ts"
  ]
}

// === ARCHIVO: src/domain/models/Product.ts ===
/**
 * Modelo de dominio del catálogo.
 *
 * La entidad no conoce Express, class-validator ni mecanismos de persistencia:
 * solo describe los datos que identifican a un producto y ofrece constructores
 * convenientes para que los adaptadores puedan reconstruirla sin duplicar la
 * forma del objeto. Las invariantes de entrada se validan en la capa de
 * aplicación antes de crear o actualizar una instancia.
 */
export interface ProductProps {
  id: string;
  name: string;
  price: number;
  category: string;
}

export class Product {
  id: string;
  name: string;
  price: number;
  category: string;

  constructor();
  constructor(props: ProductProps);
  constructor(id: string, name: string, price: number, category: string);
  constructor(
    idOrProps?: string | ProductProps,
    name?: string,
    price?: number,
    category?: string,
  ) {
    if (typeof idOrProps === 'string') {
      this.id = idOrProps;
      this.name = name ?? '';
      this.price = price ?? 0;
      this.category = category ?? '';
      return;
    }

    if (idOrProps) {
      this.id = idOrProps.id;
      this.name = idOrProps.name;
      this.price = idOrProps.price;
      this.category = idOrProps.category;
      return;
    }

    this.id = '';
    this.name = '';
    this.price = 0;
    this.category = '';
  }

  /**
   * Construye una entidad a partir de una representación plana.
   * Resulta útil en adaptadores de persistencia y en pruebas.
   */
  static fromPrimitives(primitives: ProductProps): Product {
    return new Product(primitives);
  }
}

// === ARCHIVO: src/application/dto/CreateProductInput.ts ===
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Datos necesarios para registrar un producto en el catálogo.
 *
 * Este DTO pertenece a la capa de aplicación y es independiente de la entidad
 * de dominio: su responsabilidad es describir y validar la entrada que llega
 * desde el adaptador HTTP. La normalización de espacios y la comparación de
 * nombres duplicados se resuelven en los casos de uso.
 */
export class CreateProductInput {
  @IsString({ message: 'id debe ser un texto' })
  @IsNotEmpty({ message: 'id es obligatorio' })
  @Matches(/\S/, { message: 'id no puede contener solo espacios' })
  @MaxLength(64, { message: 'id no puede superar los 64 caracteres' })
  id: string;

  @IsString({ message: 'name debe ser un texto' })
  @IsNotEmpty({ message: 'name es obligatorio' })
  @Matches(/\S/, { message: 'name no puede contener solo espacios' })
  @MaxLength(120, { message: 'name no puede superar los 120 caracteres' })
  name: string;

  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price: number;

  @IsString({ message: 'category debe ser un texto' })
  @IsNotEmpty({ message: 'category es obligatorio' })
  @Matches(/\S/, { message: 'category no puede contener solo espacios' })
  @MaxLength(80, { message: 'category no puede superar los 80 caracteres' })
  category: string;
}

// === ARCHIVO: src/application/dto/UpdateProductInput.ts ===
import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Representa el reemplazo completo de los datos editables de un producto.
 *
 * El identificador no forma parte de este DTO porque viaja en la ruta y no
 * puede modificarse. Mantener este contrato separado de Product permite que
 * las reglas de entrada evolucionen sin alterar la entidad de dominio.
 */
export class UpdateProductInput {
  @IsString({ message: 'name debe ser un texto' })
  @IsNotEmpty({ message: 'name es obligatorio' })
  @Matches(/\S/, { message: 'name no puede contener solo espacios' })
  @MaxLength(120, { message: 'name no puede superar los 120 caracteres' })
  name: string;

  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price: number;

  @IsString({ message: 'category debe ser un texto' })
  @IsNotEmpty({ message: 'category es obligatorio' })
  @Matches(/\S/, { message: 'category no puede contener solo espacios' })
  @MaxLength(80, { message: 'category no puede superar los 80 caracteres' })
  category: string;
}

// === ARCHIVO: src/domain/ports/ProductRepository.ts ===
import { Product } from '../models/Product';

/**
 * Puerto de persistencia definido por el dominio.
 *
 * Los casos de uso dependen de esta abstracción y no de una base de datos,
 * un mapa en memoria o una caché concreta. Cada operación trabaja con
 * entidades Product y deja fuera del dominio los detalles de serialización,
 * conexiones y manejo de errores de infraestructura.
 */
export interface ProductRepository {
  /** Devuelve todos los productos en el orden que defina el adaptador. */
  findAll(): Promise<Product[]>;

  /** Busca un producto por su identificador; devuelve null si no existe. */
  findById(id: string): Promise<Product | null>;

  /** Persiste un producto nuevo y devuelve la instancia almacenada. */
  create(product: Product): Promise<Product>;

  /** Reemplaza los datos de un producto existente. */
  update(product: Product): Promise<Product>;

  /** Elimina el producto asociado al identificador indicado. */
  delete(id: string): Promise<void>;
}

// === ARCHIVO: src/application/ports/ProductServicePort.ts ===
import { Product } from '../../domain/models/Product';
import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';

/**
 * Puerto de casos de uso consumido por el adaptador HTTP.
 *
 * Las rutas no conocen la implementación concreta del servicio: solo invocan
 * estas operaciones con DTOs ya validados. Los errores de negocio, como un
 * nombre duplicado o un producto inexistente, se expresan mediante las
 * excepciones de dominio y son traducidos por el manejador HTTP centralizado.
 */
export interface ProductServicePort {
  /** Lista el catálogo completo. */
  listProducts(): Promise<Product[]>;

  /** Obtiene un producto o rechaza la operación si no existe. */
  getProductById(id: string): Promise<Product>;

  /** Registra un producto nuevo respetando las reglas de unicidad. */
  createProduct(input: CreateProductInput): Promise<Product>;

  /** Actualiza los datos editables del producto identificado por id. */
  updateProduct(id: string, input: UpdateProductInput): Promise<Product>;

  /** Elimina un producto existente del catálogo. */
  deleteProduct(id: string): Promise<void>;
}

// === ARCHIVO: src/application/ports/RequestValidator.ts ===
import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';

/**
 * Puerto de validación de payloads HTTP.
 *
 * Convierte un cuerpo de tipo desconocido en el DTO correspondiente o
 * rechaza la solicitud antes de que el caso de uso sea invocado. La capa de
 * infraestructura puede implementarlo con class-transformer y class-validator,
 * pero el contrato no expone esas librerías ni objetos de Express.
 *
 * Se admiten implementaciones síncronas o asíncronas para que la validación
 * pueda resolverse en memoria o delegar en una librería basada en promesas.
 */
export interface RequestValidator {
  /** Valida y normaliza los datos de creación de un producto. */
  validateCreate(
    payload: unknown,
  ): CreateProductInput | Promise<CreateProductInput>;

  /** Valida y normaliza los datos de actualización de un producto. */
  validateUpdate(
    payload: unknown,
  ): UpdateProductInput | Promise<UpdateProductInput>;
}

// === ARCHIVO: src/application/services/ProductService.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { ConflictError } from '../../domain/errors/ConflictError';
import { NotFoundError } from '../../domain/errors/NotFoundError';
import { Product } from '../../domain/models/Product';
import { ProductRepository } from '../../domain/ports/ProductRepository';
import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';
import { ProductServicePort } from '../ports/ProductServicePort';

/**
 * Implementa los casos de uso del catálogo sobre el puerto de persistencia.
 *
 * La clase no conoce Express ni el adaptador concreto: todas sus decisiones
 * de negocio se expresan en términos de ProductRepository y de los DTOs de
 * aplicación. Los errores del repositorio se dejan propagar para que la capa
 * de interfaz los traduzca al contrato HTTP correspondiente.
 */
export class ProductService implements ProductServicePort {
  private readonly repository: ProductRepository;

  constructor(repository: ProductRepository) {
    this.repository = repository;
  }

  /**
   * Devuelve el catálogo respetando el orden definido por el adaptador.
   * Una falla de lectura se propaga sin sustituirla por una lista vacía.
   */
  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  /**
   * Registra un producto verificando primero la disponibilidad de su id.
   * La comprobación previa evita escrituras innecesarias; la garantía final
   * de unicidad sigue perteneciendo a la frontera de persistencia.
   */
  async create(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async listProducts(): Promise<Product[]> {
    throw new Error('TODO(reto): listProducts');
  }

  async getProductById(id: string): Promise<Product> {
    throw new Error('TODO(reto): getProductById');
  }

  async createProduct(input: CreateProductInput): Promise<Product> {
    throw new Error('TODO(reto): createProduct');
  }

  async updateProduct(
    id: string,
    input: UpdateProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): updateProduct');
  }

  async deleteProduct(id: string): Promise<void> {
    throw new Error('TODO(reto): deleteProduct');
  }

  private async ensureNameIsAvailable(
    name: string,
    excludedId?: string,
  ): Promise<void> {
    throw new Error('TODO(reto): ensureNameIsAvailable');
  }

  private static normalizeName(name: string): string {
    throw new Error('TODO(reto): normalizeName');
  }
}

// === ARCHIVO: src/infrastructure/persistence/InMemoryProductRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductInput } from '../../application/dto/CreateProductInput';
import { ConflictError } from '../../domain/errors/ConflictError';
import { NotFoundError } from '../../domain/errors/NotFoundError';
import { Product } from '../../domain/models/Product';
import { ProductRepository } from '../../domain/ports/ProductRepository';

/**
 * Adaptador de persistencia en memoria para el catálogo.
 *
 * Un Map conserva el orden de inserción y permite resolver búsquedas por
 * identificador sin recorrer la colección. La unicidad se vuelve a comprobar
 * aquí para que la frontera de persistencia siga siendo segura aunque una
 * comprobación previa del caso de uso haya quedado desactualizada.
 */
export class InMemoryProductRepository implements ProductRepository {
  private readonly products = new Map<string, Product>();

  /** Lista los productos en el orden en que fueron almacenados. */
  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async create(input: CreateProductInput): Promise<Product>;
  async create(product: Product): Promise<Product>;
  async create(
    inputOrProduct: CreateProductInput | Product,
  ): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  async update(product: Product): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }
}

// === ARCHIVO: src/infrastructure/http/routes/productRoutes.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { NextFunction, Request, Response, Router } from 'express';
import { ProductServicePort } from '../../../application/ports/ProductServicePort';
import { RequestValidator } from '../../../application/ports/RequestValidator';

type AsyncRouteHandler = (
  req: Request,
  res: Response,
  next: NextFunction,
) => Promise<void>;

/**
 * Express 4 no captura promesas rechazadas: este adaptador entrega cualquier
 * rechazo a next para que el manejador centralizado construya la respuesta.
 */
function asyncRoute(handler: AsyncRouteHandler): any {
  throw new Error('TODO(reto): asyncRoute');
}

/**
 * Registra los endpoints REST del catálogo.
 *
 * Las rutas solo traducen HTTP: validan el cuerpo mediante RequestValidator,
 * delegan los casos de uso en ProductServicePort y serializan el resultado.
 * No consultan repositorios, no escriben respuestas de error y no duplican
 * reglas de negocio.
 */
export function createProductRouter(deps: {
  products: ProductServicePort;
  validator: RequestValidator;
}): Router {
  const router = Router();

  router.get(
    '/products',
    asyncRoute(async (_req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.get(
    '/products/:id',
    asyncRoute(async (req, res) => {
      throw new Error('TODO(reto): get');
    }),
  );

  router.post(
    '/products',
    asyncRoute(async (req, res) => {
      throw new Error('TODO(reto): post');
    }),
  );

  router.put(
    '/products/:id',
    asyncRoute(async (req, res) => {
      throw new Error('TODO(reto): put');
    }),
  );

  router.delete(
    '/products/:id',
    asyncRoute(async (req, res) => {
      throw new Error('TODO(reto): delete');
    }),
  );

  return router;
}

// === ARCHIVO: src/application/validators/ProductValidator.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';
import { ValidationError } from '../../domain/errors/ValidationError';
import { RequestValidator } from '../ports/RequestValidator';

type ValidationDetails = Record<string, string>;

const CREATE_FIELDS = new Set(['id', 'name', 'price', 'category']);
const UPDATE_FIELDS = new Set(['name', 'price', 'category']);

/**
 * Construye el error de validación y garantiza sus datos públicos aunque la
 * clase concreta del dominio inicialice las propiedades de otra manera.
 */
function buildValidationError(
  message: string,
  details: ValidationDetails,
): ValidationError {
  let error: ValidationError;

  try {
    const ErrorType = ValidationError as unknown as new (
      errorMessage: string,
      errorDetails?: ValidationDetails,
    ) => ValidationError;
    error = new ErrorType(message, details);
  } catch {
    error = Object.create(ValidationError.prototype) as ValidationError;
  }

  try {
    Object.defineProperties(error, {
      name: {
        configurable: true,
        value: 'ValidationError',
      },
      message: {
        configurable: true,
        writable: true,
        value: message,
      },
      details: {
        configurable: true,
        enumerable: true,
        writable: true,
        value: details,
      },
    });
  } catch {
    // La clase concreta ya pudo haber fijado sus propiedades como inmutables.
  }

  return error;
}

function isPayloadObject(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}

function collectUnknownFields(
  payload: Record<string, unknown>,
  allowedFields: ReadonlySet<string>,
  details: ValidationDetails,
): void {
  for (const field of Object.keys(payload)) {
    if (!allowedFields.has(field)) {
      details[field] = `El campo ${field} no está permitido`;
    }
  }
}

function readRequiredString(
  payload: Record<string, unknown>,
  field: string,
  maxLength: number,
  details: ValidationDetails,
): string {
  const value = payload[field];

  if (typeof value !== 'string') {
    details[field] = `${field} debe ser un texto`;
    return '';
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    details[field] = `${field} es obligatorio`;
    return '';
  }

  if (normalized.length > maxLength) {
    details[field] = `${field} no puede superar los ${maxLength} caracteres`;
  }

  return normalized;
}

function readPrice(
  payload: Record<string, unknown>,
  details: ValidationDetails,
): number {
  const value = payload.price;

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    details.price = 'price debe ser un número finito';
    return 0;
  }

  if (value < 0) {
    details.price = 'price no puede ser negativo';
  }

  return value;
}

function invalidMessage(details: ValidationDetails): string {
  const fields = Object.keys(details);
  return fields.length > 0
    ? `La solicitud contiene datos inválidos: ${fields.join(', ')}`
    : 'La solicitud contiene datos inválidos';
}

/**
 * Valida y normaliza los payloads del catálogo antes de invocar los casos de
 * uso. La validación es pura: no consulta servicios ni repositorios.
 */
export class ProductValidator implements RequestValidator {
  validateCreate(payload: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateUpdate(payload: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdate');
  }
}

// === ARCHIVO: src/infrastructure/http/middleware/HttpErrorHandler.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import { ConflictError } from '../../../domain/errors/ConflictError';
import { NotFoundError } from '../../../domain/errors/NotFoundError';
import { RepositoryError } from '../../../domain/errors/RepositoryError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { HttpErrorResponse } from '../models/HttpErrorResponse';

interface ErrorDescriptor {
  status: number;
  code: string;
  message: string;
  details?: Record<string, string>;
}

function safeMessage(error: unknown, fallback: string): string {
  const message = (error as { message?: unknown }).message;
  return typeof message === 'string' && message.trim().length > 0
    ? message
    : fallback;
}

function validationDetails(
  error: ValidationError,
): Record<string, string> | undefined {
  const rawDetails = (error as unknown as { details?: unknown }).details;

  if (
    typeof rawDetails !== 'object' ||
    rawDetails === null ||
    Array.isArray(rawDetails)
  ) {
    return undefined;
  }

  const entries = Object.entries(rawDetails as Record<string, unknown>).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string',
  );

  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

function describeError(error: unknown): ErrorDescriptor {
  if (error instanceof ValidationError) {
    return {
      status: 400,
      code: 'validation_error',
      message: safeMessage(error, 'La solicitud contiene datos inválidos'),
      details: validationDetails(error),
    };
  }

  if (error instanceof ConflictError) {
    return {
      status: 409,
      code: 'conflict',
      message: safeMessage(error, 'La operación entra en conflicto con el catálogo'),
    };
  }

  if (error instanceof NotFoundError) {
    return {
      status: 404,
      code: 'not_found',
      message: safeMessage(error, 'El producto solicitado no existe'),
    };
  }

  if (error instanceof RepositoryError) {
    return {
      status: 503,
      code: 'repository_unavailable',
      message: 'El almacenamiento de productos no está disponible',
    };
  }

  return {
    status: 500,
    code: 'internal_error',
    message: 'Ocurrió un error interno',
  };
}

function toHttpErrorResponse(descriptor: ErrorDescriptor): HttpErrorResponse {
  const error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  } = {
    code: descriptor.code,
    message: descriptor.message,
  };

  if (descriptor.details && Object.keys(descriptor.details).length > 0) {
    error.details = descriptor.details;
  }

  return { error } as HttpErrorResponse;
}

/**
 * Middleware terminal del catálogo. Es el único punto que serializa errores
 * de las rutas y evita filtrar stacks o mensajes de infraestructura.
 */
export class HttpErrorHandler {
  handle(
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    throw new Error('TODO(reto): handle');
  }
}

// === ARCHIVO: src/infrastructure/persistence/CachingProductRepository.ts ===
// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductInput } from '../../application/dto/CreateProductInput';
import { Product } from '../../domain/models/Product';
import { ProductRepository } from '../../domain/ports/ProductRepository';

type ListCapableRepository = ProductRepository & {
  list?: () => Promise<Product[]>;
};

/**
 * Decorador de caché para lecturas del catálogo.
 *
 * La caché solo guarda listados completados correctamente. Toda escritura
 * exitosa invalida el resultado para que la siguiente lectura vuelva a pasar
 * por el repositorio delegado.
 */
export class CachingProductRepository implements ProductRepository {
  private cachedProducts: Product[] | null = null;

  constructor(private readonly delegate: ProductRepository) {}

  /** Devuelve el listado cacheado o lo obtiene del delegado una sola vez. */
  async list(): Promise<Product[]> {
    throw new Error('TODO(reto): list');
  }

  /** Mantiene el contrato del puerto con el mismo comportamiento de list(). */
  async findAll(): Promise<Product[]> {
    throw new Error('TODO(reto): findAll');
  }

  /** Las consultas puntuales se delegan sin alterar la caché de listados. */
  async findById(id: string): Promise<Product | null> {
    throw new Error('TODO(reto): findById');
  }

  async create(product: Product): Promise<Product>;
  async create(input: CreateProductInput): Promise<Product>;
  async create(
    inputOrProduct: Product | CreateProductInput,
  ): Promise<Product> {
    throw new Error('TODO(reto): create');
  }

  /** Delega el reemplazo e invalida únicamente cuando finaliza con éxito. */
  async update(product: Product): Promise<Product> {
    throw new Error('TODO(reto): update');
  }

  /** Delega la eliminación e invalida únicamente cuando finaliza con éxito. */
  async delete(id: string): Promise<void> {
    throw new Error('TODO(reto): delete');
  }

  private async readAllFromDelegate(): Promise<Product[]> {
    throw new Error('TODO(reto): readAllFromDelegate');
  }

  private toProduct(input: Product | CreateProductInput): Product {
    throw new Error('TODO(reto): toProduct');
  }
}

// === ARCHIVO: src/acceptance/f1.test.ts ===
import { Router } from 'express';
import { CreateProductInput } from '../application/dto/CreateProductInput';
import { ProductServicePort } from '../application/ports/ProductServicePort';
import { RequestValidator } from '../application/ports/RequestValidator';
import { ProductService } from '../application/services/ProductService';
import { ConflictError } from '../domain/errors/ConflictError';
import { Product } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';
import { InMemoryProductRepository } from '../infrastructure/persistence/InMemoryProductRepository';
import { createProductRouter } from '../infrastructure/http/routes/productRoutes';

type RouteHandler = (req: any, res: any, next: any) => void;

interface RouteLayer {
  route?: {
    path: string;
    methods: Record<string, boolean>;
    stack: Array<{ handle: RouteHandler }>;
  };
}

interface ResponseDouble {
  statusCode: number | null;
  body: unknown;
  status: jest.Mock;
  json: jest.Mock;
  send: jest.Mock;
}

function buildCreateInput(
  overrides: Partial<CreateProductInput> = {},
): CreateProductInput {
  return Object.assign(
    new CreateProductInput(),
    {
      id: 'p-1',
      name: 'Teclado mecánico',
      price: 250000,
      category: 'Periféricos',
    },
    overrides,
  );
}

function createRepositoryDouble(
  overrides: {
    findAll?: jest.Mock;
    findById?: jest.Mock;
    create?: jest.Mock;
    update?: jest.Mock;
    delete?: jest.Mock;
  } = {},
): ProductRepository {
  return {
    findAll: overrides.findAll ?? jest.fn().mockResolvedValue([]),
    findById: overrides.findById ?? jest.fn().mockResolvedValue(null),
    create: overrides.create ?? jest.fn(),
    update: overrides.update ?? jest.fn(),
    delete: overrides.delete ?? jest.fn(),
  };
}

function createServiceDouble() {
  return {
    listProducts: jest.fn(),
    getProductById: jest.fn(),
    createProduct: jest.fn(),
    updateProduct: jest.fn(),
    deleteProduct: jest.fn(),
  };
}

function createValidatorDouble() {
  return {
    validateCreate: jest.fn(),
    validateUpdate: jest.fn(),
  };
}

function createResponseDouble(): ResponseDouble {
  const res: ResponseDouble = {
    statusCode: null,
    body: undefined,
    status: jest.fn(),
    json: jest.fn(),
    send: jest.fn(),
  };

  res.status.mockImplementation((code: number) => {
    res.statusCode = code;
    return res;
  });
  res.json.mockImplementation((payload: unknown) => {
    res.body = payload;
    return res;
  });
  res.send.mockImplementation((payload?: unknown) => {
    res.body = payload;
    return res;
  });

  return res;
}

function findRouteHandler(
  router: Router,
  method: 'get' | 'post',
  path: string,
): RouteHandler {
  const { stack } = router as unknown as { stack: RouteLayer[] };
  const layer = stack.find(
    (candidate) =>
      candidate.route?.path === path &&
      candidate.route.methods[method] === true,
  );

  if (!layer?.route) {
    throw new Error(`No se encontró la ruta ${method.toUpperCase()} ${path}`);
  }

  const handlers = layer.route.stack;
  return handlers[handlers.length - 1].handle;
}

async function invoke(
  handler: RouteHandler,
  req: unknown,
  res: ResponseDouble,
  next: jest.Mock,
): Promise<void> {
  handler(req, res, next);
  await new Promise<void>((resolve) => setImmediate(resolve));
}

describe('ProductService — casos de uso del catálogo', () => {
  it('Lista los productos en el orden del repositorio', async () => {
    const first = new Product('p-1', 'Teclado', 120000, 'Periféricos');
    const second = new Product('p-2', 'Monitor', 800000, 'Pantallas');
    const findAll = jest.fn().mockResolvedValue([first, second]);
    const create = jest.fn();
    const repository = createRepositoryDouble({ findAll, create });
    const service = new ProductService(repository);

    const result = await service.list();

    expect(result).toEqual([first, second]);
    expect(findAll).toHaveBeenCalledTimes(1);
    expect(create).not.toHaveBeenCalled();
  });

  it('Crea un producto cuando el identificador está libre', async () => {
    const input = buildCreateInput();
    const findById = jest.fn().mockResolvedValue(null);
    const create = jest
      .fn()
      .mockImplementation(async (product: Product) => product);
    const service = new ProductService(
      createRepositoryDouble({ findById, create }),
    );

    const result = await service.create(input);

    expect(findById).toHaveBeenCalledWith('p-1');
    expect(create).toHaveBeenCalledTimes(1);
    expect(create.mock.calls[0][0]).toBeInstanceOf(Product);
    expect(result).toEqual(
      new Product('p-1', input.name, input.price, input.category),
    );
    expect(findById.mock.invocationCallOrder[0]).toBeLessThan(
      create.mock.invocationCallOrder[0],
    );
  });

  it('Rechaza un identificador de producto duplicado', async () => {
    const existing = new Product('p-1', 'Producto existente', 10, 'General');
    const findById = jest.fn().mockResolvedValue(existing);
    const create = jest.fn();
    const service = new ProductService(
      createRepositoryDouble({ findById, create }),
    );

    await expect(service.create(buildCreateInput())).rejects.toBeInstanceOf(
      ConflictError,
    );
    expect(create).not.toHaveBeenCalled();
  });

  it('Propaga un fallo de lectura del repositorio', async () => {
    const failure = new Error('fallo de lectura del repositorio');
    const findAll = jest.fn().mockRejectedValue(failure);
    const service = new ProductService(createRepositoryDouble({ findAll }));

    await expect(service.list()).rejects.toBe(failure);
  });
});

describe('InMemoryProductRepository — persistencia en memoria', () => {
  it('Lista un catálogo vacío sin error', async () => {
    const repository = new InMemoryProductRepository();

    await expect(repository.list()).resolves.toEqual([]);
  });

  it('Persiste un producto y permite recuperarlo', async () => {
    const repository = new InMemoryProductRepository();
    const input = buildCreateInput();

    const created = await repository.create(input);
    const listed = await repository.list();
    const found = await repository.findById('p-1');

    expect(created).toBeInstanceOf(Product);
    expect(created.id).toBe('p-1');
    expect(listed).toHaveLength(1);
    expect(listed[0]).toEqual(created);
    expect(found).toEqual(created);
  });

  it('Mantiene la unicidad en la frontera de persistencia', async () => {
    const repository = new InMemoryProductRepository();
    await repository.create(
      buildCreateInput({ id: 'p-1', name: 'Producto original' }),
    );

    await expect(
      repository.create(
        buildCreateInput({ id: 'p-1', name: 'Producto duplicado' }),
      ),
    ).rejects.toBeInstanceOf(ConflictError);

    const listed = await repository.list();
    expect(listed).toHaveLength(1);
    expect(listed[0].name).toBe('Producto original');
  });
});

describe('createProductRouter — adaptación HTTP', () => {
  it('GET /products devuelve 200 y el catálogo', async () => {
    const catalog = [
      new Product('p-1', 'Teclado', 120000, 'Periféricos'),
      new Product('p-2', 'Monitor', 800000, 'Pantallas'),
    ];
    const service: ProductServicePort & ReturnType<typeof createServiceDouble> =
      createServiceDouble();
    service.listProducts.mockResolvedValue(catalog);
    const router = createProductRouter({
      products: service,
      validator: createValidatorDouble(),
    });
    const res = createResponseDouble();
    const next = jest.fn();

    await invoke(
      findRouteHandler(router, 'get', '/products'),
      { body: undefined },
      res,
      next,
    );

    expect(service.listProducts).toHaveBeenCalledTimes(1);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith(catalog);
    expect(next).not.toHaveBeenCalled();
  });

  it('POST /products devuelve 201 y el producto creado', async () => {
    const rawBody = {
      id: 'p-9',
      name: '  Mouse  ',
      price: 80000,
      category: 'Periféricos',
    };
    const normalized = buildCreateInput({
      id: 'p-9',
      name: 'Mouse',
      price: 80000,
      category: 'Periféricos',
    });
    const created = new Product('p-9', 'Mouse', 80000, 'Periféricos');
    const validator: RequestValidator &
      ReturnType<typeof createValidatorDouble> = createValidatorDouble();
    validator.validateCreate.mockReturnValue(normalized);
    const service: ProductServicePort & ReturnType<typeof createServiceDouble> =
      createServiceDouble();
    service.createProduct.mockResolvedValue(created);
    const router = createProductRouter({ products: service, validator });
    const res = createResponseDouble();
    const next = jest.fn();

    await invoke(
      findRouteHandler(router, 'post', '/products'),
      { body: rawBody },
      res,
      next,
    );

    expect(validator.validateCreate).toHaveBeenCalledWith(rawBody);
    expect(service.createProduct).toHaveBeenCalledWith(normalized);
    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith(created);
    expect(next).not.toHaveBeenCalled();
  });

  it('Un POST inválido se detiene antes del servicio', async () => {
    const validationError = new Error('payload inválido');
    const validator: RequestValidator &
      ReturnType<typeof createValidatorDouble> = createValidatorDouble();
    validator.validateCreate.mockImplementation(() => {
      throw validationError;
    });
    const service: ProductServicePort & ReturnType<typeof createServiceDouble> =
      createServiceDouble();
    const router = createProductRouter({ products: service, validator });
    const res = createResponseDouble();
    const next = jest.fn();

    await invoke(
      findRouteHandler(router, 'post', '/products'),
      { body: { id: '' } },
      res,
      next,
    );

    expect(service.createProduct).not.toHaveBeenCalled();
    expect(next).toHaveBeenCalledWith(validationError);
    expect(res.status).not.toHaveBeenCalled();
  });

  it('Un fallo de listado llega al middleware de errores', async () => {
    const repositoryError = new Error('fallo de persistencia');
    const service: ProductServicePort & ReturnType<typeof createServiceDouble> =
      createServiceDouble();
    service.listProducts.mockRejectedValue(repositoryError);
    const router = createProductRouter({
      products: service,
      validator: createValidatorDouble(),
    });
    const res = createResponseDouble();
    const next = jest.fn();

    await invoke(
      findRouteHandler(router, 'get', '/products'),
      { body: undefined },
      res,
      next,
    );

    expect(next).toHaveBeenCalledWith(repositoryError);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });

  it('Un fallo de creación no produce una respuesta exitosa', async () => {
    const normalized = buildCreateInput();
    const conflictError = new ConflictError(
      'El identificador del producto ya existe',
    );
    const validator: RequestValidator &
      ReturnType<typeof createValidatorDouble> = createValidatorDouble();
    validator.validateCreate.mockReturnValue(normalized);
    const service: ProductServicePort & ReturnType<typeof createServiceDouble> =
      createServiceDouble();
    service.createProduct.mockRejectedValue(conflictError);
    const router = createProductRouter({ products: service, validator });
    const res = createResponseDouble();
    const next = jest.fn();

    await invoke(
      findRouteHandler(router, 'post', '/products'),
      { body: { id: 'p-1' } },
      res,
      next,
    );

    expect(next).toHaveBeenCalledWith(conflictError);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/acceptance/f2.test.ts ===
import type { Request, Response } from 'express';
import { ProductValidator } from '../application/validators/ProductValidator';
import { CreateProductInput } from '../application/dto/CreateProductInput';
import { ValidationError } from '../domain/errors/ValidationError';
import { ConflictError } from '../domain/errors/ConflictError';
import { RepositoryError } from '../domain/errors/RepositoryError';
import { HttpErrorHandler } from '../infrastructure/http/middleware/HttpErrorHandler';

interface ResponseDouble {
  headersSent: boolean;
  statusCode: number | null;
  body: unknown;
  status: jest.Mock;
  json: jest.Mock;
}

interface ErrorBody {
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
}

function validPayload(): Record<string, unknown> {
  return {
    id: 'p-1',
    name: 'Teclado mecánico',
    price: 120,
    category: 'perifericos',
  };
}

function captureValidationError(action: () => unknown): ValidationError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ValidationError);
    return error as ValidationError;
  }

  throw new Error('Se esperaba un ValidationError');
}

function detailsOf(error: ValidationError): Record<string, string> {
  return (
    (error as unknown as { details?: Record<string, string> }).details ?? {}
  );
}

function simulatedError<T extends Error>(
  prototype: object,
  message: string,
): T {
  const error = Object.create(prototype) as T;

  Object.defineProperties(error, {
    name: {
      configurable: true,
      value: 'SimulatedError',
    },
    message: {
      configurable: true,
      writable: true,
      value: message,
    },
    stack: {
      configurable: true,
      writable: true,
      value: `SimulatedError: ${message}\\n    at acceptance-test`,
    },
  });

  return error;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const response: ResponseDouble = {
    headersSent,
    statusCode: null,
    body: undefined,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockImplementation((statusCode: number) => {
    response.statusCode = statusCode;
    return response;
  });

  response.json.mockImplementation((body: unknown) => {
    response.body = body;
    return response;
  });

  return response;
}

function invokeHandler(
  error: unknown,
  response: ResponseDouble,
): jest.Mock {
  const next = jest.fn();
  const handler = new HttpErrorHandler();

  handler.handle(
    error,
    {} as Request,
    response as unknown as Response,
    next,
  );

  return next;
}

function responseBody(response: ResponseDouble): ErrorBody {
  return response.body as ErrorBody;
}

describe('ProductValidator', () => {
  it('Normaliza una entrada de producto válida', () => {
    const validator = new ProductValidator();

    const result = validator.validateCreate({
      id: '  p-1  ',
      name: '  Teclado mecánico  ',
      price: 120,
      category: '  perifericos  ',
    });

    expect(result).toBeInstanceOf(CreateProductInput);
    expect(result).toEqual({
      id: 'p-1',
      name: 'Teclado mecánico',
      price: 120,
      category: 'perifericos',
    });
    expect(Object.keys(result).sort()).toEqual(
      ['id', 'name', 'price', 'category'].sort(),
    );
  });

  it('Rechaza un nombre ausente o en blanco', () => {
    const validator = new ProductValidator();
    const withoutName = validPayload();
    delete withoutName.name;

    const missingNameError = captureValidationError(() =>
      validator.validateCreate(withoutName),
    );
    const blankNameError = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), name: '   ' }),
    );

    expect(detailsOf(missingNameError).name).toEqual(expect.any(String));
    expect(detailsOf(blankNameError).name).toEqual(expect.any(String));
  });

  it('Rechaza un precio negativo o no numérico', () => {
    const validator = new ProductValidator();

    for (const price of [-1, '120', Number.NaN, Number.POSITIVE_INFINITY]) {
      const error = captureValidationError(() =>
        validator.validateCreate({ ...validPayload(), price }),
      );

      expect(detailsOf(error).price).toEqual(expect.any(String));
    }
  });

  it('Rechaza campos que no pertenecen al contrato', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), isAdmin: true }),
    );

    expect(detailsOf(error).isAdmin).toEqual(expect.any(String));
    expect(error.message).toContain('isAdmin');
  });

  it('Rechaza un cuerpo que no es un objeto', () => {
    const validator = new ProductValidator();

    for (const payload of [null, [], 'producto', 42, true]) {
      const error = captureValidationError(() =>
        validator.validateCreate(payload),
      );

      expect(error).toBeInstanceOf(ValidationError);
    }
  });
});

describe('HttpErrorHandler', () => {
  it('Un ValidationError se traduce en 400 con detalles', () => {
    const validator = new ProductValidator();
    const validationError = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), price: -10 }),
    );
    const response = createResponseDouble();

    const next = invokeHandler(validationError, response);
    const body = responseBody(response);

    expect(response.statusCode).toBe(400);
    expect(body.error.code).toBe('validation_error');
    expect(body.error.details?.price).toEqual(expect.any(String));
    expect(next).not.toHaveBeenCalled();
  });

  it('Un ConflictError se traduce en 409', () => {
    const message = 'Ya existe un producto con ese nombre';
    const error = simulatedError<ConflictError>(
      ConflictError.prototype,
      message,
    );
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);

    expect(response.statusCode).toBe(409);
    expect(body.error.code).toBe('conflict');
    expect(body.error.message).toBe(message);
    expect(next).not.toHaveBeenCalled();
  });

  it('Un RepositoryError se traduce en 503 sin detalles internos', () => {
    const internalMessage = 'password=secret; connection reset by peer';
    const error = simulatedError<RepositoryError>(
      RepositoryError.prototype,
      internalMessage,
    );
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);
    const serializedBody = JSON.stringify(body);

    expect(response.statusCode).toBe(503);
    expect(body.error.code).toEqual(expect.any(String));
    expect(serializedBody).not.toContain(internalMessage);
    expect(serializedBody).not.toContain('stack');
    expect(body.error.details).toBeUndefined();
    expect(next).not.toHaveBeenCalled();
  });

  it('Un error desconocido se traduce en 500 genérico', () => {
    const internalMessage = 'token interno que no debe exponerse';
    const error = simulatedError<Error>(Error.prototype, internalMessage);
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);
    const serializedBody = JSON.stringify(body);

    expect(response.statusCode).toBe(500);
    expect(body.error.code).toBe('internal_error');
    expect(serializedBody).not.toContain(internalMessage);
    expect(serializedBody).not.toContain('stack');
    expect(next).not.toHaveBeenCalled();
  });

  it('Una respuesta ya iniciada se delega a Express', () => {
    const error = simulatedError<Error>(Error.prototype, 'fallo tardío');
    const response = createResponseDouble(true);

    const next = invokeHandler(error, response);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(error);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});

// === ARCHIVO: src/acceptance/f3.test.ts ===
import { CreateProductInput } from '../application/dto/CreateProductInput';
import { RepositoryError } from '../domain/errors/RepositoryError';
import { Product } from '../domain/models/Product';
import { ProductRepository } from '../domain/ports/ProductRepository';
import { CachingProductRepository } from '../infrastructure/persistence/CachingProductRepository';

class FakeProductRepository implements ProductRepository {
  products: Product[];
  listCalls = 0;
  findAllCalls = 0;
  createCalls = 0;
  readFailures: unknown[] = [];
  createFailure: unknown;

  constructor(products: Product[] = []) {
    this.products = [...products];
  }

  async list(): Promise<Product[]> {
    this.listCalls += 1;
    return this.readProducts();
  }

  async findAll(): Promise<Product[]> {
    this.findAllCalls += 1;
    return this.readProducts();
  }

  async findById(id: string): Promise<Product | null> {
    return this.products.find((product) => product.id === id) ?? null;
  }

  async create(product: Product): Promise<Product> {
    this.createCalls += 1;

    if (this.createFailure !== undefined) {
      throw this.createFailure;
    }

    this.products = [...this.products, product];
    return product;
  }

  async update(product: Product): Promise<Product> {
    this.products = this.products.map((current) =>
      current.id === product.id ? product : current,
    );
    return product;
  }

  async delete(id: string): Promise<void> {
    this.products = this.products.filter((product) => product.id !== id);
  }

  private async readProducts(): Promise<Product[]> {
    const failure = this.readFailures.shift();

    if (failure !== undefined) {
      throw failure;
    }

    return [...this.products];
  }
}

function product(id: string, name: string, price: number): Product {
  return new Product(id, name, price, 'perifericos');
}

function createInput(
  id: string,
  name: string,
  price: number,
): CreateProductInput {
  return Object.assign(new CreateProductInput(), {
    id,
    name,
    price,
    category: 'perifericos',
  });
}

function simulatedError<T extends Error>(
  prototype: object,
  message: string,
): T {
  const error = Object.create(prototype) as T;

  Object.defineProperties(error, {
    name: {
      configurable: true,
      value: 'SimulatedRepositoryError',
    },
    message: {
      configurable: true,
      writable: true,
      value: message,
    },
    stack: {
      configurable: true,
      writable: true,
      value: `SimulatedRepositoryError: ${message}\\n    at acceptance-test`,
    },
  });

  return error;
}

describe('CachingProductRepository', () => {
  it('Reutiliza una lectura exitosa sin volver al delegado', async () => {
    const expected = [
      product('p-1', 'Teclado', 100),
      product('p-2', 'Mouse', 50),
    ];
    const delegate = new FakeProductRepository(expected);
    const repository = new CachingProductRepository(delegate);

    const first = await repository.list();
    const second = await repository.list();

    expect(first).toEqual(expected);
    expect(second).toEqual(expected);
    expect(delegate.listCalls).toBe(1);
    expect(delegate.findAllCalls).toBe(0);
  });

  it('Invalida la caché después de una creación exitosa', async () => {
    const delegate = new FakeProductRepository([
      product('p-1', 'Teclado', 100),
    ]);
    const repository = new CachingProductRepository(delegate);

    await repository.list();
    const created = await repository.create(
      createInput('p-2', 'Mouse', 50),
    );
    const refreshed = await repository.list();

    expect(created.id).toBe('p-2');
    expect(delegate.createCalls).toBe(1);
    expect(delegate.listCalls).toBe(2);
    expect(refreshed.map((item) => item.id)).toContain('p-2');
  });

  it('No cachea un fallo de lectura', async () => {
    const failure = simulatedError<RepositoryError>(
      RepositoryError.prototype,
      'fallo temporal de lectura',
    );
    const delegate = new FakeProductRepository([
      product('p-1', 'Teclado', 100),
    ]);
    delegate.readFailures.push(failure);
    const repository = new CachingProductRepository(delegate);

    await expect(repository.list()).rejects.toBe(failure);
    const recovered = await repository.list();

    expect(recovered.map((item) => item.id)).toEqual(['p-1']);
    expect(delegate.listCalls).toBe(2);
  });

  it('Un fallo de creación no contamina la caché', async () => {
    const initial = [product('p-1', 'Teclado', 100)];
    const failure = simulatedError<RepositoryError>(
      RepositoryError.prototype,
      'no se pudo persistir',
    );
    const delegate = new FakeProductRepository(initial);
    const repository = new CachingProductRepository(delegate);

    const cached = await repository.list();
    delegate.createFailure = failure;

    await expect(
      repository.create(createInput('p-2', 'Mouse', 50)),
    ).rejects.toBe(failure);

    const afterFailure = await repository.list();

    expect(delegate.createCalls).toBe(1);
    expect(afterFailure).toEqual(cached);
    expect(afterFailure.map((item) => item.id)).toEqual(['p-1']);
    expect(delegate.listCalls).toBe(1);
  });
});

// === ARCHIVO: src/domain/errors/ValidationError.ts ===
/**
 * Detalles de validación indexados por el campo que originó el rechazo.
 * Solo contiene mensajes seguros para exponer al cliente HTTP.
 */
export type ValidationErrorDetails = Record<string, string>;

/**
 * Error de aplicación para entradas que no cumplen el contrato.
 *
 * Pertenece al dominio y no conoce Express. La capa de infraestructura lo
 * traduce a una respuesta 400 utilizando su mensaje y, cuando existen, los
 * detalles por campo. La copia defensiva evita que el llamador modifique el
 * diagnóstico después de lanzar el error.
 */
export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly details?: ValidationErrorDetails;

  constructor(
    message = 'La solicitud contiene datos inválidos',
    details?: ValidationErrorDetails,
  ) {
    super(message);
    this.name = 'ValidationError';

    if (details && Object.keys(details).length > 0) {
      this.details = { ...details };
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/ConflictError.ts ===
/**
 * Error de aplicación para operaciones que contradicen el estado actual del
 * catálogo, como reutilizar un identificador o un nombre ya registrado.
 *
 * No depende de Express ni de persistencia. El adaptador HTTP lo traduce a
 * 409 y puede adjuntar detalles seguros cuando el caso de uso los proporcione.
 */
export class ConflictError extends Error {
  readonly code = 'CONFLICT_ERROR';
  readonly statusCode = 409;
  readonly details?: Record<string, string>;

  constructor(
    message = 'La operación entra en conflicto con un recurso existente',
    details?: Record<string, string>,
  ) {
    super(message);
    this.name = 'ConflictError';

    if (details && Object.keys(details).length > 0) {
      this.details = { ...details };
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/RepositoryError.ts ===
/**
 * Error de aplicación que representa un fallo de persistencia.
 *
 * El mensaje público debe ser seguro y comprensible. La causa original se
 * conserva para diagnóstico interno, pero el manejador HTTP la traduce a una
 * respuesta 503 sin exponer detalles de infraestructura, stacks ni credenciales.
 */
export class RepositoryError extends Error {
  readonly code = 'REPOSITORY_ERROR';
  readonly statusCode = 503;

  constructor(
    message = 'No fue posible completar la operación de persistencia',
    cause?: unknown,
  ) {
    super(message);
    this.name = 'RepositoryError';

    if (cause !== undefined) {
      this.cause = cause;
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

// === ARCHIVO: src/domain/errors/NotFoundError.ts ===
export interface NotFoundErrorContext {
  resource?: string;
  identifier?: string;
  details?: Record<string, string>;
}

/**
 * Error de dominio para operaciones que requieren un recurso inexistente.
 *
 * Permite que la capa de aplicación exprese la ausencia de un producto sin
 * conocer el transporte HTTP. El adaptador de errores puede traducirlo al
 * estado 404 utilizando su código estable y el mensaje seguro para el cliente.
 */
export class NotFoundError extends Error {
  public readonly code = 'NOT_FOUND';
  public readonly statusCode = 404;
  public readonly resource?: string;
  public readonly identifier?: string;
  public readonly details?: Record<string, string>;

  constructor(
    message = 'El recurso solicitado no existe',
    context: NotFoundErrorContext = {},
  ) {
    super(message);

    this.name = 'NotFoundError';
    this.resource = context.resource;
    this.identifier = context.identifier;
    this.details = context.details
      ? { ...context.details }
      : undefined;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, NotFoundError);
    }
  }

  static forResource(
    resource: string,
    identifier: string,
    message?: string,
  ): NotFoundError {
    return new NotFoundError(
      message ?? `No existe ${resource} con identificador ${identifier}`,
      { resource, identifier },
    );
  }

  static forProduct(identifier: string): NotFoundError {
    return NotFoundError.forResource(
      'producto',
      identifier,
      `No existe un producto con identificador ${identifier}`,
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.resource ? { resource: this.resource } : {}),
      ...(this.identifier ? { identifier: this.identifier } : {}),
      ...(this.details ? { details: { ...this.details } } : {}),
    };
  }
}

// === ARCHIVO: src/infrastructure/http/models/HttpErrorResponse.ts ===
/**
 * Detalle seguro de un error expuesto por la API.
 *
 * Los detalles solo contienen mensajes públicos asociados a campos de la
 * solicitud. Nunca deben incluir stacks, mensajes internos ni información de
 * infraestructura.
 */
export interface HttpErrorDetail {
  code: string;
  message: string;
  details?: Record<string, string>;
}

/**
 * Contrato único de respuesta de error para las rutas del catálogo.
 */
export interface HttpErrorResponse {
  error: HttpErrorDetail;
}

// === ARCHIVO: src/app.ts ===
import express, {
  Router,
  type Express,
  type NextFunction,
  type Request,
  type RequestHandler,
  type Response,
} from 'express';

import { ProductServicePort } from './application/ports/ProductServicePort';
import { RequestValidator } from './application/ports/RequestValidator';
import { ProductService } from './application/services/ProductService';
import { ProductValidator } from './application/validators/ProductValidator';
import { ProductRepository } from './domain/ports/ProductRepository';
import { HttpErrorHandler } from './infrastructure/http/middleware/HttpErrorHandler';
import { CachingProductRepository } from './infrastructure/persistence/CachingProductRepository';
import { InMemoryProductRepository } from './infrastructure/persistence/InMemoryProductRepository';

/**
 * Envuelve un handler asíncrono de Express 4 para que cualquier rechazo
 * llegue al middleware de errores en lugar de quedar sin capturar.
 */
function asyncHandler(
  handler: (req: Request, res: Response) => Promise<void>,
): RequestHandler {
  return (req, res, next) => {
    handler(req, res).catch(next);
  };
}

/**
 * Adaptador HTTP del catálogo de productos.
 * Solo valida la entrada, invoca el puerto de servicio y serializa la respuesta.
 */
function buildProductRouter(
  products: ProductServicePort,
  validator: RequestValidator,
): Router {
  const router = Router();

  router.get(
    '/products',
    asyncHandler(async (_req, res) => {
      const catalog = await products.listProducts();
      res.status(200).json(catalog);
    }),
  );

  router.get(
    '/products/:id',
    asyncHandler(async (req, res) => {
      const product = await products.getProductById(req.params.id);
      res.status(200).json(product);
    }),
  );

  router.post(
    '/products',
    asyncHandler(async (req, res) => {
      const input = await validator.validateCreate(req.body);
      const created = await products.createProduct(input);
      res.status(201).json(created);
    }),
  );

  router.put(
    '/products/:id',
    asyncHandler(async (req, res) => {
      const input = await validator.validateUpdate(req.body);
      const updated = await products.updateProduct(req.params.id, input);
      res.status(200).json(updated);
    }),
  );

  router.delete(
    '/products/:id',
    asyncHandler(async (req, res) => {
      await products.deleteProduct(req.params.id);
      res.status(204).send();
    }),
  );

  return router;
}

/**
 * Construye una instancia aislada de la API.
 *
 * Cada invocación crea su propio repositorio, decorador de caché y servicio,
 * de modo que las pruebas no comparten productos ni entradas de caché.
 * La composición de dependencias ocurre aquí; las reglas viven en sus archivos dueños.
 */
export function createApp(): Express {
  const app = express();

  app.disable('x-powered-by');

  app.get('/health', (_request: Request, response: Response): void => {
    response.json({ status: 'ok' });
  });

  app.use(
    express.json({
      limit: '100kb',
      strict: false,
    }),
  );

  const productRepository: ProductRepository = new CachingProductRepository(
    new InMemoryProductRepository(),
  );

  const productService = new ProductService(productRepository);
  const productValidator = new ProductValidator();

  app.use(buildProductRouter(productService, productValidator));

  // Middleware terminal: delega en el manejador dueño de los errores de las rutas.
  app.use(
    (
      error: unknown,
      request: Request,
      response: Response,
      next: NextFunction,
    ): void => {
      new HttpErrorHandler().handle(error, request, response, next);
    },
  );

  return app;
}

export default createApp;

// === ARCHIVO: src/server.ts ===
import type { Server } from 'node:http';
import { createApp } from './app';

const DEFAULT_PORT = 3000;
const MIN_PORT = 0;
const MAX_PORT = 65535;
const FORCED_SHUTDOWN_TIMEOUT_MS = 10_000;

/**
 * Convierte la variable PORT en un puerto TCP válido.
 *
 * Un valor ausente o vacío usa el puerto del contrato local. Los valores
 * inválidos detienen el arranque para evitar que el proceso escuche en un
 * puerto distinto al configurado por error.
 */
export function resolvePort(
  rawValue: string | undefined = process.env.PORT,
): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);

  if (
    !Number.isInteger(port) ||
    port < MIN_PORT ||
    port > MAX_PORT
  ) {
    throw new Error(
      `PORT debe ser un entero entre ${MIN_PORT} y ${MAX_PORT}; se recibió "${rawValue}"`,
    );
  }

  return port;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(
      `[server] Señal ${signal} recibida; dejando de aceptar conexiones.`,
    );

    const forcedShutdownTimer = setTimeout(() => {
      console.error(
        '[server] El cierre ordenado excedió el tiempo máximo; finalizando el proceso.',
      );
      process.exit(1);
    }, FORCED_SHUTDOWN_TIMEOUT_MS);

    forcedShutdownTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedShutdownTimer);

      if (error) {
        console.error(`[server] Error durante el cierre HTTP: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] Servidor HTTP detenido correctamente.');
      process.exitCode = 0;
    });
  };

  const onSigint = (): void => shutdown('SIGINT');
  const onSigterm = (): void => shutdown('SIGTERM');

  const removeSignalListeners = (): void => {
    process.removeListener('SIGINT', onSigint);
    process.removeListener('SIGTERM', onSigterm);
  };

  process.once('SIGINT', onSigint);
  process.once('SIGTERM', onSigterm);
  server.once('close', removeSignalListeners);
}

/**
 * Crea la aplicación, abre el puerto HTTP y registra el cierre ordenado.
 * Devuelve el servidor para que el bootstrap pueda supervisar su ciclo de vida.
 */
export function startServer(): Server {
  const port = resolvePort();
  const app = createApp();

  const server = app.listen(port, () => {
    const address = server.address();
    const listeningPort =
      address !== null && typeof address === 'object' ? address.port : port;

    console.log(
      `[server] API de productos disponible en http://localhost:${listeningPort}`,
    );
  });

  server.on('error', (error: Error) => {
    console.error(`[server] Error del servidor HTTP: ${error.message}`);
    process.exitCode = 1;
  });

  registerGracefulShutdown(server);

  return server;
}

if (require.main === module) {
  startServer();
}

export default startServer;

// === ARCHIVO: src/main.ts ===
import { startServer } from './server';

const STARTUP_FAILURE_EXIT_CODE = 1;

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

function reportStartupFailure(error: unknown): void {
  console.error('[bootstrap] No fue posible iniciar la API de productos.');
  console.error(`[bootstrap] Causa: ${describeError(error)}`);

  if (
    process.env.NODE_ENV !== 'production' &&
    error instanceof Error &&
    error.stack
  ) {
    console.error(error.stack);
  }

  process.exitCode = STARTUP_FAILURE_EXIT_CODE;
}

/**
 * Punto de entrada del proceso.
 *
 * La configuración del puerto, la creación del servidor y las señales del
 * sistema operativo se delegan en server.ts. Este bootstrap solo captura los
 * fallos sincrónicos para reportarlos y marcar una salida fallida.
 */
export function bootstrap(): void {
  try {
    startServer();
  } catch (error) {
    reportStartupFailure(error);
  }
}

if (require.main === module) {
  bootstrap();
}

export default bootstrap;
```
