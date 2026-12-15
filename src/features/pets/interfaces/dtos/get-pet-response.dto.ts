import { z } from 'zod';
import { petResponseDto } from './pet-response.dto.ts';

export const getPetResponseDto = petResponseDto.extend({
  org_whatsapp: z.string().meta({ example: '11999999999' }),
});
