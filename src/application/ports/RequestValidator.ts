import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';

/**
 * Puerto de validación de payloads HTTP.
 *
 * Convierte un cuerpo de tipo desconocido en el DTO correspondiente o
 * rechaza la solicitud antes de que el caso de uso sea invocado. La capa de
 * infraestructura puede implementarlo con class-transformer y class-validator,
 * pero el contrato no expone esas librerías ni objetos de Express.
 *
 * Se admiten implementaciones síncronas o asíncronas para que la validación
 * pueda resolverse en memoria o delegar en una librería basada en promesas.
 */
export interface RequestValidator {
  /** Valida y normaliza los datos de creación de un producto. */
  validateCreate(
    payload: unknown,
  ): CreateProductInput | Promise<CreateProductInput>;

  /** Valida y normaliza los datos de actualización de un producto. */
  validateUpdate(
    payload: unknown,
  ): UpdateProductInput | Promise<UpdateProductInput>;
}