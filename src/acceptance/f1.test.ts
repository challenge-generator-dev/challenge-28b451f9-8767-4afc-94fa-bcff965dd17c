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