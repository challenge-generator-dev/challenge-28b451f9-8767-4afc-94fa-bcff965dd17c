/**
 * Detalle seguro de un error expuesto por la API.
 *
 * Los detalles solo contienen mensajes públicos asociados a campos de la
 * solicitud. Nunca deben incluir stacks, mensajes internos ni información de
 * infraestructura.
 */
export interface HttpErrorDetail {
  code: string;
  message: string;
  details?: Record<string, string>;
}

/**
 * Contrato único de respuesta de error para las rutas del catálogo.
 */
export interface HttpErrorResponse {
  error: HttpErrorDetail;
}