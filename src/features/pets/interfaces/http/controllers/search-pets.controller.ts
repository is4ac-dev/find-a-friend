import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { makeSearchPetsUseCase } from '#features/pets/factories/make-search-pets-use-case.ts';
import { searchPetsRequestDto } from '../../dtos/search-pets-request.dto.ts';
import { searchPetsResponseDto } from '../../dtos/search-pets-response.dto.ts';

export async function searchPetsController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().get(
    '',
    {
      schema: {
        tags: ['Pets'],
        summary: 'Search pets by state and city, optionally filtering by age and size',
        querystring: searchPetsRequestDto,
        response: {
          200: searchPetsResponseDto.describe('Pets found'),
        },
      },
    },
    async (request, reply) => {
      const searchPets = makeSearchPetsUseCase();

      const { pets } = await searchPets.execute({
        state: request.query.state,
        city: request.query.city,
        age: request.query.age,
        size: request.query.size,
      });

      return reply.status(200).send({
        pets: pets.map((pet) => ({
          id: pet.id,
          org_id: pet.orgId,
          name: pet.name,
          about: pet.about,
          age: pet.age,
          size: pet.size,
        })),
      });
    },
  );
}
