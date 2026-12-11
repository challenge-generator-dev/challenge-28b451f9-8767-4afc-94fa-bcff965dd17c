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