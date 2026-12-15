import { z } from 'zod';

export const authenticateOrgResponseDto = z.object({
  token: z.string().meta({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIwYjVjMmExZSJ9.c2lnbmF0dXJl',
  }),
  refresh_token: z.string().meta({ example: 'q1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6j7k8l9z0x1c' }),
});
