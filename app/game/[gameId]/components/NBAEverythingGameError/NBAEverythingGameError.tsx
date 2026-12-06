import Link from 'next/link';

import { Card } from '@/components/ui';

type NBAEverythingGameErrorProps = {
  backHref: string;
  onRetry: () => void;
};

export default function NBAEverythingGameError({ backHref, onRetry }: NBAEverythingGameErrorProps) {
  return (
    <Card className='mx-auto mt-10 max-w-md text-center'>
      <h1 className='font-display text-3xl font-bold uppercase'>Game unavailable</h1>
      <p className='mt-2 text-muted'>We couldn’t load this game right now.</p>
      <div className='mt-4 flex justify-center gap-3'>
        <button
          className='rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-fg'
          onClick={onRetry}
          type='button'
        >
          Try again
        </button>
        <Link
          className='rounded-lg border border-line px-4 py-2 text-sm font-semibold'
          href={backHref}
        >
          Go back
        </Link>
      </div>
    </Card>
  );
}
