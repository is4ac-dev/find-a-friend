import { z } from 'zod';

export const createPetRequestDto = z.object({
  name: z.string().min(1).meta({ example: 'Rex' }),
  about: z.string().min(1).meta({ example: 'Dócil, brincalhão e ótimo com crianças.' }),
  age: z.enum(['PUPPY', 'ADULT', 'SENIOR']).meta({ example: 'ADULT' }),
  size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).meta({ example: 'MEDIUM' }),
});

export type CreatePetRequestDto = z.infer<typeof createPetRequestDto>;
