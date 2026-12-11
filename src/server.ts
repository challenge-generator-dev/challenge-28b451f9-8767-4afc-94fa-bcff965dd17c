import type { Server } from 'node:http';
import { createApp } from './app';

const DEFAULT_PORT = 3000;
const MIN_PORT = 0;
const MAX_PORT = 65535;
const FORCED_SHUTDOWN_TIMEOUT_MS = 10_000;

/**
 * Convierte la variable PORT en un puerto TCP válido.
 *
 * Un valor ausente o vacío usa el puerto del contrato local. Los valores
 * inválidos detienen el arranque para evitar que el proceso escuche en un
 * puerto distinto al configurado por error.
 */
export function resolvePort(
  rawValue: string | undefined = process.env.PORT,
): number {
  if (rawValue === undefined || rawValue.trim() === '') {
    return DEFAULT_PORT;
  }

  const port = Number(rawValue);

  if (
    !Number.isInteger(port) ||
    port < MIN_PORT ||
    port > MAX_PORT
  ) {
    throw new Error(
      `PORT debe ser un entero entre ${MIN_PORT} y ${MAX_PORT}; se recibió "${rawValue}"`,
    );
  }

  return port;
}

function registerGracefulShutdown(server: Server): void {
  let shuttingDown = false;

  const shutdown = (signal: NodeJS.Signals): void => {
    if (shuttingDown) {
      return;
    }

    shuttingDown = true;
    console.log(
      `[server] Señal ${signal} recibida; dejando de aceptar conexiones.`,
    );

    const forcedShutdownTimer = setTimeout(() => {
      console.error(
        '[server] El cierre ordenado excedió el tiempo máximo; finalizando el proceso.',
      );
      process.exit(1);
    }, FORCED_SHUTDOWN_TIMEOUT_MS);

    forcedShutdownTimer.unref();

    server.close((error?: Error) => {
      clearTimeout(forcedShutdownTimer);

      if (error) {
        console.error(`[server] Error durante el cierre HTTP: ${error.message}`);
        process.exitCode = 1;
        return;
      }

      console.log('[server] Servidor HTTP detenido correctamente.');
      process.exitCode = 0;
    });
  };

  const onSigint = (): void => shutdown('SIGINT');
  const onSigterm = (): void => shutdown('SIGTERM');

  const removeSignalListeners = (): void => {
    process.removeListener('SIGINT', onSigint);
    process.removeListener('SIGTERM', onSigterm);
  };

  process.once('SIGINT', onSigint);
  process.once('SIGTERM', onSigterm);
  server.once('close', removeSignalListeners);
}

/**
 * Crea la aplicación, abre el puerto HTTP y registra el cierre ordenado.
 * Devuelve el servidor para que el bootstrap pueda supervisar su ciclo de vida.
 */
export function startServer(): Server {
  const port = resolvePort();
  const app = createApp();

  const server = app.listen(port, () => {
    const address = server.address();
    const listeningPort =
      address !== null && typeof address === 'object' ? address.port : port;

    console.log(
      `[server] API de productos disponible en http://localhost:${listeningPort}`,
    );
  });

  server.on('error', (error: Error) => {
    console.error(`[server] Error del servidor HTTP: ${error.message}`);
    process.exitCode = 1;
  });

  registerGracefulShutdown(server);

  return server;
}

if (require.main === module) {
  startServer();
}

export default startServer;