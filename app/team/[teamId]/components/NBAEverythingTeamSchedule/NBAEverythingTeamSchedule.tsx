'use client';
import classNames from 'classnames';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

import { Card, SegmentedControl, Skeleton, TeamLogo } from '@/components/ui';
import { formatGameDate, formatSigned, SeasonSummary, TeamGame } from '@/helpers';

type Filter = 'all' | 'home' | 'away' | 'wins' | 'losses';

const FILTERS: Record<Filter, (game: TeamGame) => boolean> = {
  all: () => true,
  home: game => game.isHome,
  away: game => !game.isHome,
  wins: game => game.isWin,
  losses: game => !game.isWin,
};

function ScheduleRow({ game }: { game: TeamGame }) {
  return (
    <Link
      className='group grid grid-cols-[3.25rem_1fr_auto_auto] items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-surface-2'
      href={`/game/${game.id}`}
    >
      <span className='tabular text-xs text-muted'>{formatGameDate(game.date)}</span>
      <span className='flex min-w-0 items-center gap-2'>
        <span className='w-4 text-xs text-muted'>{game.isHome ? 'vs' : '@'}</span>
        <TeamLogo size={22} team={game.opponent} />
        <span className='truncate font-medium'>{game.opponent?.name ?? game.opponent?.abbreviation}</span>
        {game.isPostseason && (
          <span className='rounded bg-accent/15 px-1 py-px text-[10px] font-bold uppercase text-accent'>
            PO
          </span>
        )}
      </span>
      <span className='tabular flex items-center gap-2 text-sm'>
        <span
          className={classNames('w-4 text-center font-bold', {
            'text-win': game.isWin,
            'text-loss': !game.isWin,
          })}
        >
          {game.isWin ? 'W' : 'L'}
        </span>
        <span className='font-semibold'>
          {game.teamScore}–{game.opponentScore}
        </span>
      </span>
      <span className='flex items-center gap-1'>
        <span
          className={classNames('tabular w-9 text-right text-xs font-medium', {
            'text-win': game.isWin,
            'text-loss': !game.isWin,
          })}
        >
          {formatSigned(game.margin, 0)}
        </span>
        <ChevronRightIcon className='h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100' />
      </span>
    </Link>
  );
}

type NBAEverythingTeamScheduleProps = {
  isPending: boolean;
  summary: SeasonSummary;
};

export default function NBAEverythingTeamSchedule({
  isPending,
  summary,
}: NBAEverythingTeamScheduleProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const games = [...summary.games].reverse().filter(FILTERS[filter]);

  return (
    <Card
      bodyClassName='flex min-h-0 flex-1 flex-col gap-3 pt-3'
      className='flex h-full flex-col'
      subtitle={isPending ? ' ' : `${summary.games.length} games played`}
      title='Results'
    >
      <SegmentedControl<Filter>
        ariaLabel='Filter games'
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'home', label: 'Home' },
          { value: 'away', label: 'Away' },
          { value: 'wins', label: 'Wins' },
          { value: 'losses', label: 'Losses' },
        ]}
        size='sm'
        value={filter}
      />
      <div className='-mx-2 max-h-[22rem] min-h-0 flex-1 overflow-y-auto'>
        {isPending &&
          Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className='mx-2 my-2 h-8' />
          ))}
        {!isPending && (
          <div key={filter} className='animate-fade-in'>
            {games.map(game => (
              <ScheduleRow key={game.id} game={game} />
            ))}
            {!games.length && (
              <p className='py-10 text-center text-sm text-muted'>No games match this filter.</p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
