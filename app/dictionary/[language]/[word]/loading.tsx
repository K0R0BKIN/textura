import ContentLoader from 'react-content-loader';

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-2xl pt-26">
      <ContentLoader
        width="100%"
        height={140}
        speed={1.8}
        backgroundColor="light-dark(var(--muted), var(--gray-5))"
        foregroundColor="light-dark(var(--brand-4), var(--gray-6))"
      >
        <rect x="0" y="0" width="192" height="48" rx="10" />
        <rect x="0" y="64" width="128" height="20" rx="10" />
        <rect x="0" y="100" width="100%" height="16" rx="10" />
        <rect x="0" y="124" width="75%" height="16" rx="10" />
      </ContentLoader>
    </div>
  );
}
