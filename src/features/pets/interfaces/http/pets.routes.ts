import type { FastifyInstance } from 'fastify';
import { createPetController } from './controllers/create-pet.controller.ts';

export async function petsRoutes(app: FastifyInstance) {
  await app.register(createPetController);
}
