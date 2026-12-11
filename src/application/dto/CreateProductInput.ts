import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Datos necesarios para registrar un producto en el catálogo.
 *
 * Este DTO pertenece a la capa de aplicación y es independiente de la entidad
 * de dominio: su responsabilidad es describir y validar la entrada que llega
 * desde el adaptador HTTP. La normalización de espacios y la comparación de
 * nombres duplicados se resuelven en los casos de uso.
 */
export class CreateProductInput {
  @IsString({ message: 'id debe ser un texto' })
  @IsNotEmpty({ message: 'id es obligatorio' })
  @Matches(/\S/, { message: 'id no puede contener solo espacios' })
  @MaxLength(64, { message: 'id no puede superar los 64 caracteres' })
  id: string;

  @IsString({ message: 'name debe ser un texto' })
  @IsNotEmpty({ message: 'name es obligatorio' })
  @Matches(/\S/, { message: 'name no puede contener solo espacios' })
  @MaxLength(120, { message: 'name no puede superar los 120 caracteres' })
  name: string;

  @IsNumber(
    { allowNaN: false, allowInfinity: false },
    { message: 'price debe ser un número finito' },
  )
  @Min(0, { message: 'price no puede ser negativo' })
  price: number;

  @IsString({ message: 'category debe ser un texto' })
  @IsNotEmpty({ message: 'category es obligatorio' })
  @Matches(/\S/, { message: 'category no puede contener solo espacios' })
  @MaxLength(80, { message: 'category no puede superar los 80 caracteres' })
  category: string;
}