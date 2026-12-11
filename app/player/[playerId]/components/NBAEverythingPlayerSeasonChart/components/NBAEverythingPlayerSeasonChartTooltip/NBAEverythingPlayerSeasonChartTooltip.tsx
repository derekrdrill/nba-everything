import { TooltipContentProps } from 'recharts';

import ChartDetailsCard from '@/components/common/ChartDetailsCard/ChartDetailsCard';
import { formatGameDate, isDidNotPlay } from '@/helpers';
import { NBAPlayerGame } from '@/types';

type NBAEverythingPlayerSeasonChartTooltipProps = TooltipContentProps & {
  onOpen?: (gameId: number) => void;
};

export default function NBAEverythingPlayerSeasonChartTooltip({
  active,
  coordinate,
  onOpen,
  payload,
}: NBAEverythingPlayerSeasonChartTooltipProps) {
  const game = payload?.[0]?.payload as (NBAPlayerGame & { index: number }) | undefined;
  if (!active || !game) return null;

  const summary = (
    <>
      <div className='flex items-center gap-2'>
        {game.win !== null && (
          <span className={game.win ? 'font-bold text-win' : 'font-bold text-loss'}>
            {game.win ? 'W' : 'L'}
          </span>
        )}
        {isDidNotPlay(game) ? (
          <span className='font-semibold text-muted'>DNP</span>
        ) : (
          <span className='tabular font-semibold'>{game.pts} PTS</span>
        )}
        <span className='text-muted'>{game.opponent ?? '—'}</span>
      </div>
      <div className='mt-0.5 text-xs text-muted'>
        {formatGameDate(game.date, { weekday: 'short' })}
        {game.postseason && ' · Playoffs'} · Click for details
      </div>
    </>
  );

  if (onOpen) {
    return (
      <ChartDetailsCard coordinate={coordinate} onOpen={() => onOpen(game.id)}>
        {summary}
      </ChartDetailsCard>
    );
  }

  return (
    <div className='rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-xl'>
      {summary}
    </div>
  );
}
