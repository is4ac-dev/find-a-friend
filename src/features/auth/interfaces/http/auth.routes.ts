import type { FastifyInstance } from 'fastify';
import { authenticateOrgController } from './controllers/authenticate-org.controller.ts';
import { logoutController } from './controllers/logout.controller.ts';
import { refreshSessionController } from './controllers/refresh-session.controller.ts';

export async function authRoutes(app: FastifyInstance) {
  await app.register(authenticateOrgController);
  await app.register(refreshSessionController);
  await app.register(logoutController);
}
