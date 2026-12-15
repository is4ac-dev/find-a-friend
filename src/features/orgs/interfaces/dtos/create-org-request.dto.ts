import { z } from 'zod';

export const createOrgRequestDto = z.object({
  author_name: z.string().min(1).meta({ example: 'Maria Silva' }),
  email: z.email().meta({ example: 'maria.silva@patinhas.org' }),
  whatsapp: z.string().min(1).meta({ example: '11987654321' }),
  password: z.string().min(1).meta({ example: 'S3nh@Segura123' }),
  state: z.string().length(2).meta({ example: 'SP' }),
  city: z.string().min(1).meta({ example: 'São Paulo' }),
});

export type CreateOrgRequestDto = z.infer<typeof createOrgRequestDto>;
