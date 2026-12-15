import type { FastifyInstance } from 'fastify';
import type { ZodTypeProvider } from 'fastify-type-provider-zod';
import { z } from 'zod';
import { makeLogoutUseCase } from '#features/auth/factories/make-logout-use-case.ts';
import { logoutRequestDto } from '../../dtos/logout-request.dto.ts';

export async function logoutController(app: FastifyInstance) {
  app.withTypeProvider<ZodTypeProvider>().post(
    '/logout',
    {
      schema: {
        tags: ['Auth'],
        summary: 'Log out by revoking a refresh token',
        body: logoutRequestDto,
        response: {
          204: z.undefined().describe('Logged out'),
        },
      },
    },
    async (request, reply) => {
      await makeLogoutUseCase().execute({ refreshToken: request.body.refresh_token });

      return reply.status(204).send();
    },
  );
}
