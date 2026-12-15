import type { FastifyInstance } from 'fastify';
import { createOrgController } from './controllers/create-org.controller.ts';

export async function orgsRoutes(app: FastifyInstance) {
  await app.register(createOrgController);
}
