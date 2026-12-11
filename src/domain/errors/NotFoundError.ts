export interface NotFoundErrorContext {
  resource?: string;
  identifier?: string;
  details?: Record<string, string>;
}

/**
 * Error de dominio para operaciones que requieren un recurso inexistente.
 *
 * Permite que la capa de aplicación exprese la ausencia de un producto sin
 * conocer el transporte HTTP. El adaptador de errores puede traducirlo al
 * estado 404 utilizando su código estable y el mensaje seguro para el cliente.
 */
export class NotFoundError extends Error {
  public readonly code = 'NOT_FOUND';
  public readonly statusCode = 404;
  public readonly resource?: string;
  public readonly identifier?: string;
  public readonly details?: Record<string, string>;

  constructor(
    message = 'El recurso solicitado no existe',
    context: NotFoundErrorContext = {},
  ) {
    super(message);

    this.name = 'NotFoundError';
    this.resource = context.resource;
    this.identifier = context.identifier;
    this.details = context.details
      ? { ...context.details }
      : undefined;

    Object.setPrototypeOf(this, new.target.prototype);

    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, NotFoundError);
    }
  }

  static forResource(
    resource: string,
    identifier: string,
    message?: string,
  ): NotFoundError {
    return new NotFoundError(
      message ?? `No existe ${resource} con identificador ${identifier}`,
      { resource, identifier },
    );
  }

  static forProduct(identifier: string): NotFoundError {
    return NotFoundError.forResource(
      'producto',
      identifier,
      `No existe un producto con identificador ${identifier}`,
    );
  }

  toJSON(): Record<string, unknown> {
    return {
      name: this.name,
      code: this.code,
      message: this.message,
      ...(this.resource ? { resource: this.resource } : {}),
      ...(this.identifier ? { identifier: this.identifier } : {}),
      ...(this.details ? { details: { ...this.details } } : {}),
    };
  }
}