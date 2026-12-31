'use client';

import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from '@/components/ui/empty';

export default function Error() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>Couldn’t load this word</EmptyTitle>
        <EmptyDescription>Something went wrong. Try again.</EmptyDescription>
      </EmptyHeader>
    </Empty>
  );
}
