/**
 * Error de aplicación para operaciones que contradicen el estado actual del
 * catálogo, como reutilizar un identificador o un nombre ya registrado.
 *
 * No depende de Express ni de persistencia. El adaptador HTTP lo traduce a
 * 409 y puede adjuntar detalles seguros cuando el caso de uso los proporcione.
 */
export class ConflictError extends Error {
  readonly code = 'CONFLICT_ERROR';
  readonly statusCode = 409;
  readonly details?: Record<string, string>;

  constructor(
    message = 'La operación entra en conflicto con un recurso existente',
    details?: Record<string, string>,
  ) {
    super(message);
    this.name = 'ConflictError';

    if (details && Object.keys(details).length > 0) {
      this.details = { ...details };
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}