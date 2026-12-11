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