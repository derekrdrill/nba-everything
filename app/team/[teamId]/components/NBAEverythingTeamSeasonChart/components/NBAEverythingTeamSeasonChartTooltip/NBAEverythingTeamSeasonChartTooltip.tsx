import { useLayoutEffect } from 'react';
import { TooltipContentProps } from 'recharts';

import { TeamLogo } from '@/components/ui';
import { formatGameDate, TeamGame } from '@/helpers';

type NBAEverythingTeamSeasonChartTooltipProps = TooltipContentProps & {
  onShow?: (gameId: number) => void;
};

export default function NBAEverythingTeamSeasonChartTooltip({
  active,
  onShow,
  payload,
}: NBAEverythingTeamSeasonChartTooltipProps) {
  const game = payload?.[0]?.payload as TeamGame | undefined;
  const gameId = active && game ? game.id : null;

  useLayoutEffect(() => {
    if (gameId != null) onShow?.(gameId);
  }, [gameId, onShow]);

  if (!active || !game) return null;

  return (
    <div className='rounded-xl border border-line bg-surface px-3 py-2 text-sm shadow-xl'>
      <div className='flex items-center gap-2'>
        <span className={game.isWin ? 'font-bold text-win' : 'font-bold text-loss'}>
          {game.isWin ? 'W' : 'L'}
        </span>
        <span className='tabular font-semibold'>
          {game.teamScore}–{game.opponentScore}
        </span>
        <span className='text-muted'>{game.isHome ? 'vs' : '@'}</span>
        <TeamLogo size={18} team={game.opponent} />
        <span className='font-medium'>{game.opponent?.abbreviation}</span>
      </div>
      <div className='mt-0.5 text-xs text-muted'>
        {formatGameDate(game.date, { weekday: 'short' })}
        {game.isPostseason && ' · Playoffs'} · Click for details
      </div>
    </div>
  );
}
