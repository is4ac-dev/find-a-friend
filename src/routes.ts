import type { FastifyInstance } from 'fastify';
import { authRoutes } from './features/auth/interfaces/http/auth.routes.ts';
import { orgsRoutes } from './features/orgs/interfaces/http/orgs.routes.ts';

export async function routes(app: FastifyInstance) {
  await app.register(orgsRoutes, { prefix: '/orgs' });
  await app.register(authRoutes, { prefix: '/sessions' });
}
