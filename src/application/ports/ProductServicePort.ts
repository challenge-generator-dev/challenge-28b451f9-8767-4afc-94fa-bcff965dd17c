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