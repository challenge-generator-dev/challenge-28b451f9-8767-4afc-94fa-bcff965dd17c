// TODO(reto): archivo stubbeado; implementa los cuerpos.
import { CreateProductInput } from '../dto/CreateProductInput';
import { UpdateProductInput } from '../dto/UpdateProductInput';
import { ValidationError } from '../../domain/errors/ValidationError';
import { RequestValidator } from '../ports/RequestValidator';

type ValidationDetails = Record<string, string>;

const CREATE_FIELDS = new Set(['id', 'name', 'price', 'category']);
const UPDATE_FIELDS = new Set(['name', 'price', 'category']);

/**
 * Construye el error de validación y garantiza sus datos públicos aunque la
 * clase concreta del dominio inicialice las propiedades de otra manera.
 */
function buildValidationError(
  message: string,
  details: ValidationDetails,
): ValidationError {
  let error: ValidationError;

  try {
    const ErrorType = ValidationError as unknown as new (
      errorMessage: string,
      errorDetails?: ValidationDetails,
    ) => ValidationError;
    error = new ErrorType(message, details);
  } catch {
    error = Object.create(ValidationError.prototype) as ValidationError;
  }

  try {
    Object.defineProperties(error, {
      name: {
        configurable: true,
        value: 'ValidationError',
      },
      message: {
        configurable: true,
        writable: true,
        value: message,
      },
      details: {
        configurable: true,
        enumerable: true,
        writable: true,
        value: details,
      },
    });
  } catch {
    // La clase concreta ya pudo haber fijado sus propiedades como inmutables.
  }

  return error;
}

function isPayloadObject(payload: unknown): payload is Record<string, unknown> {
  return typeof payload === 'object' && payload !== null && !Array.isArray(payload);
}

function collectUnknownFields(
  payload: Record<string, unknown>,
  allowedFields: ReadonlySet<string>,
  details: ValidationDetails,
): void {
  for (const field of Object.keys(payload)) {
    if (!allowedFields.has(field)) {
      details[field] = `El campo ${field} no está permitido`;
    }
  }
}

function readRequiredString(
  payload: Record<string, unknown>,
  field: string,
  maxLength: number,
  details: ValidationDetails,
): string {
  const value = payload[field];

  if (typeof value !== 'string') {
    details[field] = `${field} debe ser un texto`;
    return '';
  }

  const normalized = value.trim();

  if (normalized.length === 0) {
    details[field] = `${field} es obligatorio`;
    return '';
  }

  if (normalized.length > maxLength) {
    details[field] = `${field} no puede superar los ${maxLength} caracteres`;
  }

  return normalized;
}

function readPrice(
  payload: Record<string, unknown>,
  details: ValidationDetails,
): number {
  const value = payload.price;

  if (typeof value !== 'number' || !Number.isFinite(value)) {
    details.price = 'price debe ser un número finito';
    return 0;
  }

  if (value < 0) {
    details.price = 'price no puede ser negativo';
  }

  return value;
}

function invalidMessage(details: ValidationDetails): string {
  const fields = Object.keys(details);
  return fields.length > 0
    ? `La solicitud contiene datos inválidos: ${fields.join(', ')}`
    : 'La solicitud contiene datos inválidos';
}

/**
 * Valida y normaliza los payloads del catálogo antes de invocar los casos de
 * uso. La validación es pura: no consulta servicios ni repositorios.
 */
export class ProductValidator implements RequestValidator {
  validateCreate(payload: unknown): CreateProductInput {
    throw new Error('TODO(reto): validateCreate');
  }

  validateUpdate(payload: unknown): UpdateProductInput {
    throw new Error('TODO(reto): validateUpdate');
  }
}