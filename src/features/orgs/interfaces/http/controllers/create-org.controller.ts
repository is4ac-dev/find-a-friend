import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { OrgAlreadyExistsError } from '#features/orgs/domain/errors/org-already-exists-error.ts';
import { makeCreateOrgUseCase } from '#features/orgs/factories/make-create-org-use-case.ts';
import { createOrgRequestDto } from '../../dtos/create-org-request.dto.ts';
import { createOrgResponseDto } from '../../dtos/create-org-response.dto.ts';

export async function createOrgController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '',
    {
      schema: {
        tags: ['Orgs'],
        summary: 'Create an org',
        body: createOrgRequestDto,
        response: {
          201: createOrgResponseDto.describe('Org created'),
          409: z
            .object({ message: z.string().meta({ example: new OrgAlreadyExistsError().message }) })
            .describe('Email already registered'),
        },
      },
    },
    async (request, reply) => {
      const createOrg = makeCreateOrgUseCase();

      try {
        const { createdOrg } = await createOrg.execute({
          authorName: request.body.author_name,
          email: request.body.email,
          whatsapp: request.body.whatsapp,
          password: request.body.password,
          state: request.body.state,
          city: request.body.city,
        });

        return reply.status(201).send({
          id: createdOrg.id,
          author_name: createdOrg.authorName,
          email: createdOrg.email,
          whatsapp: createdOrg.whatsapp,
          state: createdOrg.state,
          city: createdOrg.city,
        });
      } catch (error) {
        if (error instanceof OrgAlreadyExistsError) {
          return reply.status(409).send({ message: error.message });
        }

        throw error;
      }
    },
  );
}
