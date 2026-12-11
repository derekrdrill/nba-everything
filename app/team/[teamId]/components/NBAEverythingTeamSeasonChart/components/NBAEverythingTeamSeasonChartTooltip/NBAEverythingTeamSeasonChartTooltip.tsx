import { SyntheticEvent } from 'react';
import { TooltipContentProps } from 'recharts';

import { TeamLogo } from '@/components/ui';
import { formatGameDate, TeamGame } from '@/helpers';

type NBAEverythingTeamSeasonChartTooltipProps = TooltipContentProps & {
  onOpen?: (gameId: number) => void;
};

// The tooltip floats across neighboring bars. Keep the tap on this game.
const holdHoveredGame = (event: SyntheticEvent) => {
  event.stopPropagation();
};

export default function NBAEverythingTeamSeasonChartTooltip({
  active,
  onOpen,
  payload,
}: NBAEverythingTeamSeasonChartTooltipProps) {
  const game = payload?.[0]?.payload as TeamGame | undefined;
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
    </button>
  );
}
