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