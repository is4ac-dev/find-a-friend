import type { FastifyInstance } from 'fastify';
import { createPetController } from './controllers/create-pet.controller.ts';
import { getPetController } from './controllers/get-pet.controller.ts';
import { searchPetsController } from './controllers/search-pets.controller.ts';

export async function petsRoutes(app: FastifyInstance) {
  await app.register(createPetController);
  await app.register(searchPetsController);
  await app.register(getPetController);
}
