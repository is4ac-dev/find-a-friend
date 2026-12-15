import fastifyJwt from '@fastify/jwt';
import fastifySwagger from '@fastify/swagger';
import scalarApiReference from '@scalar/fastify-api-reference';
import fastify from 'fastify';
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  type ZodTypeProvider,
} from 'fastify-type-provider-zod';
import { routes } from './routes.ts';
import { env } from './env.ts';

export const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setValidatorCompiler(validatorCompiler);
app.setSerializerCompiler(serializerCompiler);

if (env.NODE_ENV !== 'PROD') {
  await app.register(fastifySwagger, {
    openapi: {
      info: {
        title: 'Find a Friend API',
        description: 'API for a pet adoption system',
        version: '1.0.0',
      },
      components: {
        securitySchemes: {
          bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        },
      },
    },
    transform: jsonSchemaTransform,
  });

  await app.register(scalarApiReference, {
    routePrefix: '/docs',
  });
}

await app.register(fastifyJwt, { secret: env.JWT_SECRET });

await app.register(routes);
