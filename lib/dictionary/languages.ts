import { z } from 'zod';

export const LanguageSchema = z.enum(['en']);
export type Language = z.infer<typeof LanguageSchema>;
