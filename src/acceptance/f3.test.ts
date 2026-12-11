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