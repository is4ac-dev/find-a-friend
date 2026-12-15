import type { FastifyInstance } from 'fastify';
import { authenticateOrgController } from './controllers/authenticate-org.controller.ts';

export async function authRoutes(app: FastifyInstance) {
  await app.register(authenticateOrgController);
}
