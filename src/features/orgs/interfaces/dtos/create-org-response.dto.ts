import { z } from 'zod';

export const createOrgResponseDto = z.object({
  id: z.uuid().meta({ example: '0b5c2a1e-6f1d-4c3a-9a57-2f8e9d4b7c10' }),
  author_name: z.string().meta({ example: 'Maria Silva' }),
  email: z.email().meta({ example: 'maria.silva@patinhas.org' }),
  whatsapp: z.string().meta({ example: '11987654321' }),
  state: z.string().meta({ example: 'SP' }),
  city: z.string().meta({ example: 'São Paulo' }),
});
