import Link from 'next/link';

interface TagProps {
  name: string;
  count?: number;
}

export function Tag({ name, count }: TagProps) {
  return (
    <Link
      href={`/search?keyword=${encodeURIComponent(name)}`}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-bg-tertiary rounded-full text-sm text-text-secondary hover:bg-accent-light hover:text-accent transition-colors duration-150"
    >
      <span>{name}</span>
      {count !== undefined && (
        <span className="text-xs text-text-tertiary">{count}</span>
      )}
    </Link>
  );
}
