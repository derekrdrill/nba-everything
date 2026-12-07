'use client';
import { useState } from 'react';

import { Card, SegmentedControl, Skeleton } from '@/components/ui';
import { NBAEverythingPlayerGameLogRow } from '@/app/player/[playerId]/components/NBAEverythingPlayerGameLog/components';
import { NBAPlayerGame } from '@/types';

type Filter = 'all' | 'regular' | 'playoffs' | 'wins' | 'losses';

const FILTERS: Record<Filter, (game: NBAPlayerGame) => boolean> = {
  all: () => true,
  regular: game => !game.postseason,
  playoffs: game => game.postseason,
  wins: game => game.win === true,
  losses: game => game.win === false,
};

type NBAEverythingPlayerGameLogProps = {
  games?: NBAPlayerGame[];
  isPending: boolean;
};

export default function NBAEverythingPlayerGameLog({
  games,
  isPending,
}: NBAEverythingPlayerGameLogProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = (games ?? []).filter(FILTERS[filter]);

  return (
    <Card
      bodyClassName='flex min-h-0 flex-1 flex-col gap-3 pt-3'
      className='flex h-full flex-col'
      subtitle={isPending ? ' ' : `${games?.length ?? 0} games`}
      title='Game Log'
    >
      <SegmentedControl<Filter>
        ariaLabel='Filter games'
        onChange={setFilter}
        options={[
          { value: 'all', label: 'All' },
          { value: 'regular', label: 'Regular' },
          { value: 'playoffs', label: 'Playoffs' },
          { value: 'wins', label: 'Wins' },
          { value: 'losses', label: 'Losses' },
        ]}
        size='sm'
        value={filter}
      />
      <div className='-mx-2 max-h-[22rem] min-h-0 flex-1 overflow-y-auto'>
        {isPending &&
          Array.from({ length: 8 }).map((_, index) => (
            <Skeleton key={index} className='mx-2 my-2 h-10' />
          ))}
        {!isPending && (
          <div className='animate-fade-in' key={filter}>
            {visible.map(game => (
              <NBAEverythingPlayerGameLogRow game={game} key={game.id} />
            ))}
            {!visible.length && (
              <p className='py-10 text-center text-sm text-muted'>
                {games?.length ? 'No games match this filter.' : 'No games this season.'}
              </p>
            )}
          </div>
        )}
      </div>
    </Card>
  );
}
