import {
  IsNotEmpty,
  IsNumber,
  IsString,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';

/**
 * Representa el reemplazo completo de los datos editables de un producto.
 *
 * El identificador no forma parte de este DTO porque viaja en la ruta y no
 * puede modificarse. Mantener este contrato separado de Product permite que
 * las reglas de entrada evolucionen sin alterar la entidad de dominio.
 */
export class UpdateProductInput {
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