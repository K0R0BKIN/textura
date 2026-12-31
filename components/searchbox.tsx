'use client';

import { SearchIcon } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLayoutEffect, useRef, useState, type SubmitEvent } from 'react';

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group';
import type { Language } from '@/lib/dictionary/languages';

function useSearchBox() {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim();
  const hasQuery = trimmedQuery !== '';

  useLayoutEffect(() => {
    inputRef.current?.focus();

    return () => {
      setQuery('');
    };
  }, []);

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!hasQuery) return;

    const language: Language = 'en';

    router.push(`/dictionary/${language}/${encodeURIComponent(trimmedQuery)}`);
  }

  return { inputRef, query, setQuery, hasQuery, handleSubmit };
}

function SearchBox() {
  const { inputRef, query, setQuery, hasQuery, handleSubmit } = useSearchBox();

  return (
    <form role="search" className="w-full" onSubmit={handleSubmit}>
      <InputGroup className="h-14 rounded-2xl bg-card shadow-xs ring-border *:data-[slot=input-group-control]:pr-3 *:data-[slot=input-group-control]:pl-4">
        <InputGroupInput
          ref={inputRef}
          type="text"
          aria-label="Dictionary search"
          placeholder="Search Textura..."
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
          autoComplete="off"
          spellCheck={false}
        />

        <InputGroupAddon align="inline-end" className="pr-2">
          <InputGroupButton
            type="submit"
            aria-label="Search"
            variant="default"
            size="icon-lg"
            disabled={!hasQuery}
          >
            <SearchIcon />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </form>
  );
}

export { SearchBox };
