import 'server-only';

import { ArticleSchema, type Article } from './schemas';

const baseUrl = process.env.DICTIONARY_API_URL!;

export async function getArticle(
  word: string,
  language: string,
): Promise<Article | null> {
  const response = await fetch(
    `${baseUrl}/articles/${encodeURIComponent(language)}/${encodeURIComponent(word)}`,
  );

  if (response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Failed to fetch article (${response.status})`);
  }

  return ArticleSchema.parse(await response.json());
}
