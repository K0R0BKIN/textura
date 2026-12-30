import { z } from 'zod';

export const EntrySchema = z.object({
  headword: z.string(),
});

export type Entry = z.infer<typeof EntrySchema>;

export const ArticleSchema = z.object({
  word: z.string(),
  language: z.string(),
  entries: z.array(EntrySchema),
});

export type Article = z.infer<typeof ArticleSchema>;
