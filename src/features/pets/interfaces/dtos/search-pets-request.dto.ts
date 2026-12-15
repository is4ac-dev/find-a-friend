import { z } from 'zod';

export const searchPetsRequestDto = z.object({
  state: z.string().length(2).meta({ example: 'SP' }),
  city: z.string().min(1).meta({ example: 'São Paulo' }),
  age: z.enum(['PUPPY', 'ADULT', 'SENIOR']).optional().meta({ example: 'ADULT' }),
  size: z.enum(['SMALL', 'MEDIUM', 'LARGE']).optional().meta({ example: 'MEDIUM' }),
});

export type SearchPetsRequestDto = z.infer<typeof searchPetsRequestDto>;
