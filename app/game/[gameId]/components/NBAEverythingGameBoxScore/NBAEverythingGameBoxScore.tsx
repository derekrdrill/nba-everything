'use client';
import { useState } from 'react';

import { Card, SegmentedControl } from '@/components/ui';
import { useMediaQuery } from '@/hooks';
import { NBAEverythingGameBoxScoreTeam } from '@/app/game/[gameId]/components/NBAEverythingGameBoxScore/components';
import { GameSides } from '@/app/game/[gameId]/types';

type View = 'basic' | 'full';
type SideKey = keyof GameSides;

/** Matches the `xl` breakpoint, where two Basic grids fit side by side. */
const SIDE_BY_SIDE_QUERY = '(min-width: 1280px)';

type NBAEverythingGameBoxScoreProps = GameSides & {
  playerHref?: (playerId: number) => string;
};

export default function NBAEverythingGameBoxScore({
  away,
  home,
  playerHref,
}: NBAEverythingGameBoxScoreProps) {
  const [view, setView] = useState<View>('basic');
  const [sideKey, setSideKey] = useState<SideKey>('away');
  const isWide = useMediaQuery(SIDE_BY_SIDE_QUERY);
  const isSideBySide = isWide && view === 'basic';

  return (
    <Card
      action={
        <div className='flex flex-wrap justify-end gap-2'>
          {!isSideBySide && (
            <SegmentedControl<SideKey>
              ariaLabel='Box score team'
              onChange={setSideKey}
              options={[
                { value: 'away', label: away.stats.abbrName },
                { value: 'home', label: home.stats.abbrName },
              ]}
              size='sm'
              value={sideKey}
            />
          )}
          <SegmentedControl<View>
            ariaLabel='Box score columns'
            onChange={setView}
            options={[
              { value: 'basic', label: 'Basic' },
              { value: 'full', label: 'Full' },
            ]}
            size='sm'
            value={view}
          />
        </div>
      }
      bodyClassName='overflow-hidden rounded-b-2xl p-0 pt-3'
      subtitle={view === 'full' ? 'Shooting splits, rebounds by type, and fouls' : undefined}
      title='Box Score'
    >
      {isSideBySide ? (
        <div className='grid grid-cols-2 divide-x divide-line'>
          <NBAEverythingGameBoxScoreTeam playerHref={playerHref} side={away} view={view} />
          <NBAEverythingGameBoxScoreTeam playerHref={playerHref} side={home} view={view} />
        </div>
      ) : (
        <NBAEverythingGameBoxScoreTeam
          playerHref={playerHref}
          side={sideKey === 'home' ? home : away}
          view={view}
        />
      )}
    </Card>
  );
}
