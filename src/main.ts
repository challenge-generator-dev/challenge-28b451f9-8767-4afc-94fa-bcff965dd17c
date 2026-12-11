import { startServer } from './server';

const STARTUP_FAILURE_EXIT_CODE = 1;

function describeError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return String(error);
}

function reportStartupFailure(error: unknown): void {
  console.error('[bootstrap] No fue posible iniciar la API de productos.');
  console.error(`[bootstrap] Causa: ${describeError(error)}`);

  if (
    process.env.NODE_ENV !== 'production' &&
    error instanceof Error &&
    error.stack
  ) {
    console.error(error.stack);
  }

  process.exitCode = STARTUP_FAILURE_EXIT_CODE;
}

/**
 * Punto de entrada del proceso.
 *
 * La configuración del puerto, la creación del servidor y las señales del
 * sistema operativo se delegan en server.ts. Este bootstrap solo captura los
 * fallos sincrónicos para reportarlos y marcar una salida fallida.
 */
export function bootstrap(): void {
  try {
    startServer();
  } catch (error) {
    reportStartupFailure(error);
  }
}

if (require.main === module) {
  bootstrap();
}

export default bootstrap;