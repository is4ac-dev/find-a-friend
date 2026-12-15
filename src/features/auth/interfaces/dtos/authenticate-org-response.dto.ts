import { z } from 'zod';

export const authenticateOrgResponseDto = z.object({
  token: z.string().meta({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwYjVjMmExZSJ9.c2lnbmF0dXJl',
  }),
});
