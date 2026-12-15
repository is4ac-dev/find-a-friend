import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { InvalidCredentialsError } from '#features/auth/domain/errors/invalid-credentials-error.ts';
import { makeAuthenticateOrgUseCase } from '#features/auth/factories/make-authenticate-org-use-case.ts';
import { makeCreateRefreshTokenUseCase } from '#features/auth/factories/make-create-refresh-token-use-case.ts';
import { authenticateOrgRequestDto } from '../../dtos/authenticate-org-request.dto.ts';
import { authenticateOrgResponseDto } from '../../dtos/authenticate-org-response.dto.ts';
import { ACCESS_TOKEN_OPTIONS } from '../access-token-options.ts';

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

        const { refreshToken } = await makeCreateRefreshTokenUseCase().execute({ orgId: org.id });

        const token = app.jwt.sign({ sub: org.id }, ACCESS_TOKEN_OPTIONS);

        return reply.status(200).send({ token, refresh_token: refreshToken });
      } catch (error) {
        if (error instanceof InvalidCredentialsError) {
          return reply.status(401).send({ message: error.message });
        }

        throw error;
      }
    },
  );
}
