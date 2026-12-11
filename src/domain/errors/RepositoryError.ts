/**
 * Error de aplicación que representa un fallo de persistencia.
 *
 * El mensaje público debe ser seguro y comprensible. La causa original se
 * conserva para diagnóstico interno, pero el manejador HTTP la traduce a una
 * respuesta 503 sin exponer detalles de infraestructura, stacks ni credenciales.
 */
export class RepositoryError extends Error {
  readonly code = 'REPOSITORY_ERROR';
  readonly statusCode = 503;

  constructor(
    message = 'No fue posible completar la operación de persistencia',
    cause?: unknown,
  ) {
    super(message);
    this.name = 'RepositoryError';

    if (cause !== undefined) {
      this.cause = cause;
    }

    Object.setPrototypeOf(this, new.target.prototype);
  }
}