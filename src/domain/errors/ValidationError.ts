/**
 * Detalles de validación indexados por el campo que originó el rechazo.
 * Solo contiene mensajes seguros para exponer al cliente HTTP.
 */
export type ValidationErrorDetails = Record<string, string>;

/**
 * Error de aplicación para entradas que no cumplen el contrato.
 *
 * Pertenece al dominio y no conoce Express. La capa de infraestructura lo
 * traduce a una respuesta 400 utilizando su mensaje y, cuando existen, los
 * detalles por campo. La copia defensiva evita que el llamador modifique el
 * diagnóstico después de lanzar el error.
 */
export class ValidationError extends Error {
  readonly code = 'VALIDATION_ERROR';
  readonly statusCode = 400;
  readonly details?: ValidationErrorDetails;

  constructor(
    message = 'La solicitud contiene datos inválidos',
    details?: ValidationErrorDetails,
  ) {
    super(message);
    this.name = 'ValidationError';

    if (details && Object.keys(details).length > 0) {
      this.details = { ...details };
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}