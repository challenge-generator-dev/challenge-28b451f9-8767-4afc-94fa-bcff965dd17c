// TODO(reto): archivo stubbeado; implementa los cuerpos.
import type { NextFunction, Request, Response } from 'express';
import { ConflictError } from '../../../domain/errors/ConflictError';
import { NotFoundError } from '../../../domain/errors/NotFoundError';
import { RepositoryError } from '../../../domain/errors/RepositoryError';
import { ValidationError } from '../../../domain/errors/ValidationError';
import { HttpErrorResponse } from '../models/HttpErrorResponse';

interface ErrorDescriptor {
  status: number;
  code: string;
  message: string;
  details?: Record<string, string>;
}

function safeMessage(error: unknown, fallback: string): string {
  const message = (error as { message?: unknown }).message;
  return typeof message === 'string' && message.trim().length > 0
    ? message
    : fallback;
}

function validationDetails(
  error: ValidationError,
): Record<string, string> | undefined {
  const rawDetails = (error as unknown as { details?: unknown }).details;

  if (
    typeof rawDetails !== 'object' ||
    rawDetails === null ||
    Array.isArray(rawDetails)
  ) {
    return undefined;
  }

  const entries = Object.entries(rawDetails as Record<string, unknown>).filter(
    (entry): entry is [string, string] => typeof entry[1] === 'string',
  );

  return entries.length > 0 ? Object.fromEntries(entries) : undefined;
}

function describeError(error: unknown): ErrorDescriptor {
  if (error instanceof ValidationError) {
    return {
      status: 400,
      code: 'validation_error',
      message: safeMessage(error, 'La solicitud contiene datos inválidos'),
      details: validationDetails(error),
    };
  }

  if (error instanceof ConflictError) {
    return {
      status: 409,
      code: 'conflict',
      message: safeMessage(error, 'La operación entra en conflicto con el catálogo'),
    };
  }

  if (error instanceof NotFoundError) {
    return {
      status: 404,
      code: 'not_found',
      message: safeMessage(error, 'El producto solicitado no existe'),
    };
  }

  if (error instanceof RepositoryError) {
    return {
      status: 503,
      code: 'repository_unavailable',
      message: 'El almacenamiento de productos no está disponible',
    };
  }

  return {
    status: 500,
    code: 'internal_error',
    message: 'Ocurrió un error interno',
  };
}

function toHttpErrorResponse(descriptor: ErrorDescriptor): HttpErrorResponse {
  const error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  } = {
    code: descriptor.code,
    message: descriptor.message,
  };

  if (descriptor.details && Object.keys(descriptor.details).length > 0) {
    error.details = descriptor.details;
  }

  return { error } as HttpErrorResponse;
}

/**
 * Middleware terminal del catálogo. Es el único punto que serializa errores
 * de las rutas y evita filtrar stacks o mensajes de infraestructura.
 */
export class HttpErrorHandler {
  handle(
    error: unknown,
    _req: Request,
    res: Response,
    next: NextFunction,
  ): void {
    throw new Error('TODO(reto): handle');
  }
}