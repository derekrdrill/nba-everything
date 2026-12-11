import classNames from 'classnames';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

import { formatGameDate, formatMinutes, isDidNotPlay } from '@/helpers';
import { NBAPlayerGame } from '@/types';

const STATS = [
  ['min', 'MIN'],
  ['reb', 'REB'],
  ['ast', 'AST'],
  ['stl', 'STL'],
  ['blk', 'BLK'],
  ['turnover', 'TO'],
] as const;

export default function NBAEverythingPlayerGameLogRow({ game }: { game: NBAPlayerGame }) {
  const didNotPlay = isDidNotPlay(game);

  return (
    <Link
      className='group grid grid-cols-[3.25rem_minmax(3.5rem,1fr)_auto_auto] items-center gap-x-3 gap-y-1 rounded-lg px-2 py-2 transition-colors hover:bg-surface-2 md:grid-cols-[3.25rem_4.5rem_auto_1fr_auto_auto]'
      href={`/game/${game.id}`}
    >
      <span className='tabular text-xs text-muted'>{formatGameDate(game.date)}</span>
      <span className='flex min-w-0 items-center gap-2'>
        <span className='truncate font-medium'>{game.opponent ?? '—'}</span>
        {game.postseason && (
          <span className='rounded bg-accent/15 px-1 py-px text-[10px] font-bold uppercase text-accent'>
            PO
          </span>
        )}
      </span>
      <span className='tabular flex items-center gap-2 text-sm'>
        {game.win !== null && (
          <span
            className={classNames('w-4 text-center font-bold', {
              'text-win': game.win,
              'text-loss': !game.win,
            })}
          >
            {game.win ? 'W' : 'L'}
          </span>
        )}
        <span className='font-semibold'>
          {game.teamScore}–{game.opponentScore}
        </span>
      </span>
      <span className='col-span-4 flex flex-wrap items-baseline gap-x-3 text-xs md:col-span-1 md:justify-end'>
        {!didNotPlay &&
          STATS.map(([field, label]) => (
            <span className='tabular' key={field}>
              <span className='mr-1 text-muted'>{label}</span>
              {field === 'min' ? formatMinutes(game.min) : game[field]}
            </span>
          ))}
      </span>
      {didNotPlay ? (
        <span className='text-xs font-semibold uppercase tracking-wider text-muted'>DNP</span>
      ) : (
        <span className='tabular font-display text-lg font-bold leading-none'>{game.pts}</span>
      )}
      <ChevronRightIcon className='h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100' />
    </Link>
  );
}
