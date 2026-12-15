import { z } from 'zod';

export const createPetResponseDto = z.object({
  id: z.uuid().meta({ example: '5d1f3c7a-8b2e-4e60-b1a4-9c3f6e2d8a14' }),
  org_id: z.uuid().meta({ example: '0b5c2a1e-6f1d-4c3a-9a57-2f8e9d4b7c10' }),
  name: z.string().meta({ example: 'Rex' }),
  about: z.string().meta({ example: 'Dócil, brincalhão e ótimo com crianças.' }),
  age: z.enum(['PUPPY', 'ADULT', 'SENIOR']).meta({ example: 'ADULT' }),
  size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).meta({ example: 'MEDIUM' }),
});
