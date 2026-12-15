import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { InvalidRefreshTokenError } from '#features/auth/domain/errors/invalid-refresh-token-error.ts';
import { makeRefreshSessionUseCase } from '#features/auth/factories/make-refresh-session-use-case.ts';
import { refreshSessionRequestDto } from '../../dtos/refresh-session-request.dto.ts';
import { refreshSessionResponseDto } from '../../dtos/refresh-session-response.dto.ts';
import { ACCESS_TOKEN_OPTIONS } from '../access-token-options.ts';

export async function refreshSessionController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().patch(
    '/refresh',
    {
      schema: {
        tags: ['Auth'],
        summary: 'Refresh a session with a refresh token',
        body: refreshSessionRequestDto,
        response: {
          200: refreshSessionResponseDto.describe('Session refreshed'),
          401: z
            .object({
              message: z.string().meta({ example: new InvalidRefreshTokenError().message }),
            })
            .describe('Invalid, expired or already used refresh token'),
        },
      },
    },
    async (request, reply) => {
      const refreshSession = makeRefreshSessionUseCase();

      try {
        const { orgId, refreshToken } = await refreshSession.execute({
          refreshToken: request.body.refresh_token,
        });

        const token = app.jwt.sign({ sub: orgId }, ACCESS_TOKEN_OPTIONS);

        return reply.status(200).send({ token, refresh_token: refreshToken });
      } catch (error) {
        if (error instanceof InvalidRefreshTokenError) {
          return reply.status(401).send({ message: error.message });
        }

        throw error;
      }
    },
  );
}
