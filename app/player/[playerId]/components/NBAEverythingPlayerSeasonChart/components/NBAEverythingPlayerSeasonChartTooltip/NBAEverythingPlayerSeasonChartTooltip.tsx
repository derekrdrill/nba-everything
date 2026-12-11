import { useLayoutEffect } from 'react';
import { TooltipContentProps } from 'recharts';

import { formatGameDate } from '@/helpers';
import { NBAPlayerGame } from '@/types';

type NBAEverythingPlayerSeasonChartTooltipProps = TooltipContentProps & {
  onShow?: (gameId: number) => void;
};

export default function NBAEverythingPlayerSeasonChartTooltip({
  active,
  onShow,
  payload,
}: NBAEverythingPlayerSeasonChartTooltipProps) {
  const game = payload?.[0]?.payload as (NBAPlayerGame & { index: number }) | undefined;
  const gameId = active && game ? game.id : null;

  useLayoutEffect(() => {
    if (gameId != null) onShow?.(gameId);
  }, [gameId, onShow]);

  if (!active || !game) return null;

  return (
    <div className='rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-xl'>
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
    </div>
  );
}
