import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { verifyJwt } from '#features/auth/interfaces/http/middlewares/verify-jwt.ts';
import { makeCreatePetUseCase } from '#features/pets/factories/make-create-pet-use-case.ts';
import { createPetRequestDto } from '../../dtos/create-pet-request.dto.ts';
import { createPetResponseDto } from '../../dtos/create-pet-response.dto.ts';

export async function createPetController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '',
    {
      onRequest: [verifyJwt],
      schema: {
        tags: ['Pets'],
        summary: 'Create a pet for the authenticated org',
        security: [{ bearerAuth: [] }],
        body: createPetRequestDto,
        response: {
          201: createPetResponseDto.describe('Pet created'),
          401: z
            .object({ message: z.string().meta({ example: 'Unauthorized.' }) })
            .describe('Missing or invalid token'),
        },
      },
    },
    async (request, reply) => {
      const createPet = makeCreatePetUseCase();

      const { createdPet } = await createPet.execute({
        orgId: request.user.sub,
        name: request.body.name,
        about: request.body.about,
        age: request.body.age,
        size: request.body.size,
      });

      return reply.status(201).send({
        id: createdPet.id,
        org_id: createdPet.orgId,
        name: createdPet.name,
        about: createdPet.about,
        age: createdPet.age,
        size: createdPet.size,
      });
    },
  );
}
