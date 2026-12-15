import type { FastifyInstance } from 'fastify';
import { authRoutes } from './features/auth/interfaces/http/auth.routes.ts';
import { orgsRoutes } from './features/orgs/interfaces/http/orgs.routes.ts';
import { petsRoutes } from './features/pets/interfaces/http/pets.routes.ts';

export async function routes(app: FastifyInstance) {
  await app.register(orgsRoutes, { prefix: '/orgs' });
  await app.register(authRoutes, { prefix: '/sessions' });
  await app.register(petsRoutes, { prefix: '/pets' });
}
