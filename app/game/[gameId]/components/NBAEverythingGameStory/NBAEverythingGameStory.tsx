import { SparklesIcon } from '@heroicons/react/20/solid';

import { Card } from '@/components/ui';
import { NBAGameSummary } from '@/types';

export default function NBAEverythingGameStory({ summary }: { summary: NBAGameSummary }) {
  return (
    <Card
      action={
        <span className='flex items-center gap-1 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-semibold text-accent'>
          <SparklesIcon className='h-3.5 w-3.5' /> AI recap
        </span>
      }
      title='Game Story'
    >
      <p
        className='text-lg leading-relaxed md:text-xl'
        dangerouslySetInnerHTML={{ __html: summary.overview }}
      />
      {!!summary.keyHighlights?.length && (
        <ul className='mt-5 grid gap-x-8 gap-y-2.5 md:grid-cols-2'>
          {summary.keyHighlights.map(highlight => (
            <li key={highlight} className='flex gap-3 text-sm leading-relaxed'>
              <span className='mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent' />
              <span dangerouslySetInnerHTML={{ __html: highlight }} />
            </li>
          ))}
        </ul>
      )}
      {summary.insight && (
        <p
          className='mt-5 border-l-2 border-accent pl-4 text-sm italic leading-relaxed text-muted'
          dangerouslySetInnerHTML={{ __html: summary.insight }}
        />
      )}
    </Card>
  );
}
