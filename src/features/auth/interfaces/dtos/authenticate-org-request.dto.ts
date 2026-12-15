import { z } from 'zod';

export const authenticateOrgRequestDto = z.object({
  email: z.email().meta({ example: 'maria.silva@patinhas.org' }),
  password: z.string().min(1).meta({ example: 'S3nh@Segura123' }),
});

export type AuthenticateOrgRequestDto = z.infer<typeof authenticateOrgRequestDto>;
