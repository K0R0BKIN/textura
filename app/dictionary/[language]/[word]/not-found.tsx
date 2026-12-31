import { Empty, EmptyHeader, EmptyTitle } from '@/components/ui/empty';

export default function NotFound() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyTitle>No article found</EmptyTitle>
      </EmptyHeader>
    </Empty>
  );
}
