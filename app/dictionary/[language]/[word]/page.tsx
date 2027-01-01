import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { getArticle } from '@/lib/dictionary/articles';
import { LanguageSchema } from '@/lib/dictionary/languages';
import { Article } from './article';

export const instant = false;

type Props = PageProps<'/dictionary/[language]/[word]'>;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { word } = await params;

  return { title: word };
}

export default async function ArticlePage({ params }: Props) {
  const { word, language } = await params;

  const isSupportedLanguage = LanguageSchema.validate(language);

  if (!isSupportedLanguage) notFound();

  const decodedWord = decodeURIComponent(word);
  const article = await getArticle(decodedWord, language);

  if (!article) notFound();

  return <Article article={article} />;
}
