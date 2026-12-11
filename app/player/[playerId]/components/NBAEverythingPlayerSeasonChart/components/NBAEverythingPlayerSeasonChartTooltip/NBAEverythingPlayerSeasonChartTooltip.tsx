import { SyntheticEvent } from 'react';
import { TooltipContentProps } from 'recharts';

import { formatGameDate } from '@/helpers';
import { NBAPlayerGame } from '@/types';

type NBAEverythingPlayerSeasonChartTooltipProps = TooltipContentProps & {
  onOpen?: (gameId: number) => void;
};

// The tooltip floats across neighboring bars. Keep the tap on this game.
const holdHoveredGame = (event: SyntheticEvent) => {
  event.stopPropagation();
};

export default function NBAEverythingPlayerSeasonChartTooltip({
  active,
  onOpen,
  payload,
}: NBAEverythingPlayerSeasonChartTooltipProps) {
  const game = payload?.[0]?.payload as (NBAPlayerGame & { index: number }) | undefined;
  if (!active || !game) return null;

  return (
    <button
      className='pointer-events-auto cursor-pointer rounded-xl border border-line bg-surface px-3 py-2 text-left text-sm shadow-xl'
      data-season-chart-tooltip=''
      type='button'
      onClick={event => {
        holdHoveredGame(event);
        onOpen?.(game.id);
      }}
      onMouseDown={holdHoveredGame}
      onMouseMove={holdHoveredGame}
      onPointerDown={holdHoveredGame}
      onPointerMove={holdHoveredGame}
      onTouchEnd={holdHoveredGame}
      onTouchMove={holdHoveredGame}
      onTouchStart={holdHoveredGame}
    >
      <div className='flex items-center gap-2'>
        {game.win !== null && (
          <span className={game.win ? 'font-bold text-win' : 'font-bold text-loss'}>
            {game.win ? 'W' : 'L'}
          </span>
        )}
        <span className='tabular font-semibold'>{game.pts} PTS</span>
        <span className='text-muted'>{game.opponent ?? '—'}</span>
      </div>
      <div className='mt-0.5 text-xs text-muted'>
        {formatGameDate(game.date, { weekday: 'short' })}
        {game.postseason && ' · Playoffs'} · Click for details
      </div>
    </button>
  );
}
