# Voz Pública

Aplicación Angular modular para publicar y votar propuestas de una comunidad.
Incluye rutas lazy-loaded, sesión de demostración con una ruta protegida,
formularios reactivos, un reducer inmutable, una API Express en memoria y caché
local en IndexedDB mediante Dexie.

## Requisitos

- Node.js y npm

## Iniciar la aplicación

```bash
npm install
npm run dev
```

`npm run dev` inicia la aplicación Angular en `http://localhost:4200/` y la API
Express en `http://127.0.0.1:3000/api/proposals`. También puedes iniciar cada
proceso por separado con `npm start` y `npm run api`.

La API implementa `GET /api/proposals`, `POST /api/proposals` y
`DELETE /api/proposals/:id`. Los elementos de la API se guardan en memoria y se
reinician al detener el servidor. Las propuestas creadas también se almacenan
en la base local `VozPublicaDatabase` de Dexie.

La ruta `/mi-espacio` está protegida por `AuthGuard`. La pantalla `/ingresar`
crea una sesión de demostración local; no representa autenticación real.

## Validar

```bash
npm run build
npm test -- --watch=false
```
