import type { FastifyInstance } from 'fastify';
import { orgsRoutes } from './features/orgs/interfaces/http/orgs.routes.ts';

export async function routes(app: FastifyInstance) {
  await app.register(orgsRoutes, { prefix: '/orgs' });
}
