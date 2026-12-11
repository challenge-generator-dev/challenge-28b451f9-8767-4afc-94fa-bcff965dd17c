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