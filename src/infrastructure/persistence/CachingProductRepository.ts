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