// Desarrollo (npm start). En `ng build` se sustituye por environment.prod.ts,
// según "fileReplacements" en angular.json.
export const environment = {
  production: false,
  // Ruta relativa: proxy.conf.json la redirige a http://localhost:8080
  apiUrl: '/api/v1'
};
