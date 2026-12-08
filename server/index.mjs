import cors from 'cors';
import express from 'express';
import { randomUUID } from 'node:crypto';

const app = express();
const port = Number(process.env.API_PORT ?? 3000);
const allowedOrigins = [
  'http://localhost:4200',
  'http://127.0.0.1:4200',
  'http://localhost:4300',
  'http://127.0.0.1:4300'
];
let proposals = [
  {
    id: 'proposal-1',
    title: 'Más espacios verdes en los barrios',
    category: 'Espacio público',
    description: 'Recuperar terrenos sin uso para crear pequeños parques y zonas de encuentro.',
    upvotes: 24,
    downvotes: 2
  },
  {
    id: 'proposal-2',
    title: 'Carriles seguros para bicicletas',
    category: 'Movilidad',
    description: 'Conectar los principales barrios con ciclovías protegidas y bien señalizadas.',
    upvotes: 18,
    downvotes: 4
  },
  {
    id: 'proposal-3',
    title: 'Talleres gratuitos para jóvenes',
    category: 'Educación',
    description: 'Ofrecer actividades de tecnología, arte y oficios en los centros comunitarios.',
    upvotes: 15,
    downvotes: 1
  }
];

app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '16kb' }));

app.get('/api/proposals', (_request, response) => {
  response.json(proposals);
});

app.post('/api/proposals', (request, response) => {
  const { title, category, description } = request.body ?? {};
  if (
    typeof title !== 'string' ||
    typeof category !== 'string' ||
    typeof description !== 'string' ||
    !title.trim() ||
    !category.trim() ||
    !description.trim()
  ) {
    response.status(400).json({
      error: 'title, category y description son obligatorios.'
    });
    return;
  }

  const proposal = {
    id: randomUUID(),
    title: title.trim(),
    category: category.trim(),
    description: description.trim(),
    upvotes: 0,
    downvotes: 0
  };
  proposals = [proposal, ...proposals];
  response.status(201).json(proposal);
});

app.delete('/api/proposals/:id', (request, response) => {
  const previousLength = proposals.length;
  proposals = proposals.filter((proposal) => proposal.id !== request.params.id);
  if (proposals.length === previousLength) {
    response.status(404).json({ error: 'No se encontró la propuesta.' });
    return;
  }

  response.status(204).end();
});

app.use((error, _request, response, _next) => {
  if (error instanceof SyntaxError && 'body' in error) {
    response.status(400).json({ error: 'El cuerpo debe contener JSON válido.' });
    return;
  }

  console.error('Error en la API de propuestas:', error);
  response.status(500).json({ error: 'Error interno del servidor.' });
});

app.listen(port, '127.0.0.1', () => {
  console.log(`API de propuestas disponible en http://127.0.0.1:${port}/api/proposals`);
});
