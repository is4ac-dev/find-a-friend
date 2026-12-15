import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { InvalidCredentialsError } from '#features/auth/domain/errors/invalid-credentials-error.ts';
import { makeAuthenticateOrgUseCase } from '#features/auth/factories/make-authenticate-org-use-case.ts';
import { authenticateOrgRequestDto } from '../../dtos/authenticate-org-request.dto.ts';
import { authenticateOrgResponseDto } from '../../dtos/authenticate-org-response.dto.ts';

export async function authenticateOrgController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '',
    {
      schema: {
        tags: ['Auth'],
        summary: 'Authenticate an org',
        body: authenticateOrgRequestDto,
        response: {
          200: authenticateOrgResponseDto.describe('Org authenticated'),
          401: z
            .object({
              message: z.string().meta({ example: new InvalidCredentialsError().message }),
            })
            .describe('Invalid credentials'),
        },
      },
    },
    async (request, reply) => {
      const authenticateOrg = makeAuthenticateOrgUseCase();

      try {
        const { org } = await authenticateOrg.execute({
          email: request.body.email,
          password: request.body.password,
        });

        const token = app.jwt.sign({ sub: org.id });

        return reply.status(200).send({ token });
      } catch (error) {
        if (error instanceof InvalidCredentialsError) {
          return reply.status(401).send({ message: error.message });
        }

        throw error;
      }
    },
  );
}
