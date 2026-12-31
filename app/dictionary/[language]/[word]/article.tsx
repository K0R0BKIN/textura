import type { Article, Entry } from '@/lib/dictionary/schemas';

type ArticleProps = {
  article: Article;
};

function Article({ article }: ArticleProps) {
  const showHomographNumbers = article.entries.length > 1;

  return (
    <article className="mx-auto w-full max-w-2xl space-y-12 py-26">
      <h1 className="sr-only">{article.word}</h1>

      {article.entries.map((entry, entryIndex) => (
        <Entry
          key={entryIndex}
          entry={entry}
          homographNumber={showHomographNumbers ? entryIndex + 1 : undefined}
        />
      ))}
    </article>
  );
}

type EntryProps = {
  entry: Entry;
  homographNumber?: number;
};

function Entry({ entry, homographNumber }: EntryProps) {
  return (
    <section>
      <h2 className="font-serif text-5xl font-semibold tracking-tight [font-variation-settings:'opsz'_16]">
        {entry.headword}
        {homographNumber !== undefined && (
          <sup className="text-subtle-foreground select-none">
            {homographNumber}
          </sup>
        )}
      </h2>
    </section>
  );
}

export { Article };
