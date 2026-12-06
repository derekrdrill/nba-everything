'use client';
import { useState } from 'react';

import { Card, SegmentedControl, Skeleton } from '@/components/ui';
import { SeasonSummary, TeamGame } from '@/helpers';
import { NBAEverythingTeamScheduleRow } from '@/app/team/[teamId]/components/NBAEverythingTeamSchedule/components';

type Filter = 'all' | 'home' | 'away' | 'wins' | 'losses';

const FILTERS: Record<Filter, (game: TeamGame) => boolean> = {
  all: () => true,
  home: game => game.isHome,
  away: game => !game.isHome,
  wins: game => game.isWin,
  losses: game => !game.isWin,
};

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
              <NBAEverythingTeamScheduleRow key={game.id} game={game} />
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
