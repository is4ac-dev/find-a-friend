import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { PetNotFoundError } from '#features/pets/domain/errors/pet-not-found-error.ts';
import { makeGetPetUseCase } from '#features/pets/factories/make-get-pet-use-case.ts';
import { getPetRequestDto } from '../../dtos/get-pet-request.dto.ts';
import { petResponseDto } from '../../dtos/pet-response.dto.ts';

export async function getPetController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    '/:id',
    {
      schema: {
        tags: ['Pets'],
        summary: 'Get the details of a pet',
        params: getPetRequestDto,
        response: {
          200: petResponseDto.describe('Pet found'),
          404: z
            .object({ message: z.string().meta({ example: new PetNotFoundError().message }) })
            .describe('Pet not found'),
        },
      },
    },
    async (request, reply) => {
      const getPet = makeGetPetUseCase();

      try {
        const { pet } = await getPet.execute({ petId: request.params.id });

        return reply.status(200).send({
          id: pet.id,
          org_id: pet.orgId,
          name: pet.name,
          about: pet.about,
          age: pet.age,
          size: pet.size,
        });
      } catch (error) {
        if (error instanceof PetNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }

        throw error;
      }
    },
  );
}
