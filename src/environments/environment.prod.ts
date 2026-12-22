// Producción. Sustituye a environment.ts al compilar con `npm run build`.
// Todo lo que haya aquí es público en el navegador: no pongas claves ni secretos.
export const environment = {
  production: true,
  // Mismo dominio que el sitio. Si la API está en otro: 'https://api.tudominio.com/api/v1'
  apiUrl: '/api/v1'
};
