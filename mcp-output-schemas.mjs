import { z } from 'zod';
export const comparisonOutputs = { plan_ephemeral_linux: z.record(z.string(), z.json()) };
