import { z } from 'zod';

export const refreshSessionRequestDto = z.object({
  refresh_token: z.string().min(1).meta({ example: 'q1w2e3r4t5y6u7i8o9p0a1s2d3f4g5h6j7k8l9z0x1c' }),
});

export type RefreshSessionRequestDto = z.infer<typeof refreshSessionRequestDto>;
