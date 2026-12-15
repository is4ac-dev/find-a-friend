import { z } from 'zod';

export const getPetRequestDto = z.object({
  id: z.uuid().meta({ example: '5d1f3c7a-8b2e-4e60-b1a4-9c3f6e2d8a14' }),
});

export type GetPetRequestDto = z.infer<typeof getPetRequestDto>;
