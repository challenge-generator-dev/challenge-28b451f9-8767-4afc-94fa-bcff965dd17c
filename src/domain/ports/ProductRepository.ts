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