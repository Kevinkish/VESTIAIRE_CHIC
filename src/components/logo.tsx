import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="font-headline text-xl font-semibold text-foreground tracking-wider">
        Vestiaire Chic
      </div>
    </Link>
  );
}
