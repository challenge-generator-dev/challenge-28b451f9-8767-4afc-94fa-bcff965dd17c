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