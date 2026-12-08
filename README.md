# Voz Pública

Aplicación Angular para publicar y votar propuestas de una comunidad. Incluye
formularios reactivos con validaciones, comunicación entre componentes mediante
`@Output` y un reducer inmutable para agregar, eliminar y votar propuestas.

## Requisitos

- Node.js y npm

## Iniciar la aplicación

```bash
npm install
npm start
```

Abre `http://localhost:4200/`. La ruta raíz redirige a `/votaciones`.

## Validar

```bash
npm run build
npm test -- --watch=false
```
