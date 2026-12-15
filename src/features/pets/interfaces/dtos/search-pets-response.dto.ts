import { z } from 'zod';
import { petResponseDto } from './pet-response.dto.ts';

export const searchPetsResponseDto = z.object({
  pets: z.array(petResponseDto),
});
