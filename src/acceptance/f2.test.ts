import type { Request, Response } from 'express';
import { ProductValidator } from '../application/validators/ProductValidator';
import { CreateProductInput } from '../application/dto/CreateProductInput';
import { ValidationError } from '../domain/errors/ValidationError';
import { ConflictError } from '../domain/errors/ConflictError';
import { RepositoryError } from '../domain/errors/RepositoryError';
import { HttpErrorHandler } from '../infrastructure/http/middleware/HttpErrorHandler';

interface ResponseDouble {
  headersSent: boolean;
  statusCode: number | null;
  body: unknown;
  status: jest.Mock;
  json: jest.Mock;
}

interface ErrorBody {
  error: {
    code: string;
    message: string;
    details?: Record<string, string>;
  };
}

function validPayload(): Record<string, unknown> {
  return {
    id: 'p-1',
    name: 'Teclado mecánico',
    price: 120,
    category: 'perifericos',
  };
}

function captureValidationError(action: () => unknown): ValidationError {
  try {
    action();
  } catch (error) {
    expect(error).toBeInstanceOf(ValidationError);
    return error as ValidationError;
  }

  throw new Error('Se esperaba un ValidationError');
}

function detailsOf(error: ValidationError): Record<string, string> {
  return (
    (error as unknown as { details?: Record<string, string> }).details ?? {}
  );
}

function simulatedError<T extends Error>(
  prototype: object,
  message: string,
): T {
  const error = Object.create(prototype) as T;

  Object.defineProperties(error, {
    name: {
      configurable: true,
      value: 'SimulatedError',
    },
    message: {
      configurable: true,
      writable: true,
      value: message,
    },
    stack: {
      configurable: true,
      writable: true,
      value: `SimulatedError: ${message}\\n    at acceptance-test`,
    },
  });

  return error;
}

function createResponseDouble(headersSent = false): ResponseDouble {
  const response: ResponseDouble = {
    headersSent,
    statusCode: null,
    body: undefined,
    status: jest.fn(),
    json: jest.fn(),
  };

  response.status.mockImplementation((statusCode: number) => {
    response.statusCode = statusCode;
    return response;
  });

  response.json.mockImplementation((body: unknown) => {
    response.body = body;
    return response;
  });

  return response;
}

function invokeHandler(
  error: unknown,
  response: ResponseDouble,
): jest.Mock {
  const next = jest.fn();
  const handler = new HttpErrorHandler();

  handler.handle(
    error,
    {} as Request,
    response as unknown as Response,
    next,
  );

  return next;
}

function responseBody(response: ResponseDouble): ErrorBody {
  return response.body as ErrorBody;
}

describe('ProductValidator', () => {
  it('Normaliza una entrada de producto válida', () => {
    const validator = new ProductValidator();

    const result = validator.validateCreate({
      id: '  p-1  ',
      name: '  Teclado mecánico  ',
      price: 120,
      category: '  perifericos  ',
    });

    expect(result).toBeInstanceOf(CreateProductInput);
    expect(result).toEqual({
      id: 'p-1',
      name: 'Teclado mecánico',
      price: 120,
      category: 'perifericos',
    });
    expect(Object.keys(result).sort()).toEqual(
      ['id', 'name', 'price', 'category'].sort(),
    );
  });

  it('Rechaza un nombre ausente o en blanco', () => {
    const validator = new ProductValidator();
    const withoutName = validPayload();
    delete withoutName.name;

    const missingNameError = captureValidationError(() =>
      validator.validateCreate(withoutName),
    );
    const blankNameError = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), name: '   ' }),
    );

    expect(detailsOf(missingNameError).name).toEqual(expect.any(String));
    expect(detailsOf(blankNameError).name).toEqual(expect.any(String));
  });

  it('Rechaza un precio negativo o no numérico', () => {
    const validator = new ProductValidator();

    for (const price of [-1, '120', Number.NaN, Number.POSITIVE_INFINITY]) {
      const error = captureValidationError(() =>
        validator.validateCreate({ ...validPayload(), price }),
      );

      expect(detailsOf(error).price).toEqual(expect.any(String));
    }
  });

  it('Rechaza campos que no pertenecen al contrato', () => {
    const validator = new ProductValidator();

    const error = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), isAdmin: true }),
    );

    expect(detailsOf(error).isAdmin).toEqual(expect.any(String));
    expect(error.message).toContain('isAdmin');
  });

  it('Rechaza un cuerpo que no es un objeto', () => {
    const validator = new ProductValidator();

    for (const payload of [null, [], 'producto', 42, true]) {
      const error = captureValidationError(() =>
        validator.validateCreate(payload),
      );

      expect(error).toBeInstanceOf(ValidationError);
    }
  });
});

describe('HttpErrorHandler', () => {
  it('Un ValidationError se traduce en 400 con detalles', () => {
    const validator = new ProductValidator();
    const validationError = captureValidationError(() =>
      validator.validateCreate({ ...validPayload(), price: -10 }),
    );
    const response = createResponseDouble();

    const next = invokeHandler(validationError, response);
    const body = responseBody(response);

    expect(response.statusCode).toBe(400);
    expect(body.error.code).toBe('validation_error');
    expect(body.error.details?.price).toEqual(expect.any(String));
    expect(next).not.toHaveBeenCalled();
  });

  it('Un ConflictError se traduce en 409', () => {
    const message = 'Ya existe un producto con ese nombre';
    const error = simulatedError<ConflictError>(
      ConflictError.prototype,
      message,
    );
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);

    expect(response.statusCode).toBe(409);
    expect(body.error.code).toBe('conflict');
    expect(body.error.message).toBe(message);
    expect(next).not.toHaveBeenCalled();
  });

  it('Un RepositoryError se traduce en 503 sin detalles internos', () => {
    const internalMessage = 'password=secret; connection reset by peer';
    const error = simulatedError<RepositoryError>(
      RepositoryError.prototype,
      internalMessage,
    );
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);
    const serializedBody = JSON.stringify(body);

    expect(response.statusCode).toBe(503);
    expect(body.error.code).toEqual(expect.any(String));
    expect(serializedBody).not.toContain(internalMessage);
    expect(serializedBody).not.toContain('stack');
    expect(body.error.details).toBeUndefined();
    expect(next).not.toHaveBeenCalled();
  });

  it('Un error desconocido se traduce en 500 genérico', () => {
    const internalMessage = 'token interno que no debe exponerse';
    const error = simulatedError<Error>(Error.prototype, internalMessage);
    const response = createResponseDouble();

    const next = invokeHandler(error, response);
    const body = responseBody(response);
    const serializedBody = JSON.stringify(body);

    expect(response.statusCode).toBe(500);
    expect(body.error.code).toBe('internal_error');
    expect(serializedBody).not.toContain(internalMessage);
    expect(serializedBody).not.toContain('stack');
    expect(next).not.toHaveBeenCalled();
  });

  it('Una respuesta ya iniciada se delega a Express', () => {
    const error = simulatedError<Error>(Error.prototype, 'fallo tardío');
    const response = createResponseDouble(true);

    const next = invokeHandler(error, response);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(error);
    expect(response.status).not.toHaveBeenCalled();
    expect(response.json).not.toHaveBeenCalled();
  });
});