import { TeamLogo } from '@/components/ui';
import { NBAEverythingBoxScoreGrid } from '@/components/nba-everything';
import { rgbToCss } from '@/helpers';
import { splitBoxScoreRows } from '@/app/game/[gameId]/helpers';
import { GameSide } from '@/app/game/[gameId]/types';

type NBAEverythingGameBoxScoreTeamProps = {
  playerHref?: (playerId: number) => string;
  side: GameSide;
  view: 'basic' | 'full';
};

export default function NBAEverythingGameBoxScoreTeam({
  playerHref,
  side,
  view,
}: NBAEverythingGameBoxScoreTeamProps) {
  const { stats, totals } = side;
  const { didNotPlay, played } = splitBoxScoreRows(side.rows);

  return (
    <div className='min-w-0' data-testid={`box-score-${side.label.toLowerCase()}`}>
      <div
        className='flex flex-col gap-1 border-t-2 border-line px-5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3'
        style={{ borderTopColor: rgbToCss(side.color) }}
      >
        <span className='flex min-w-0 items-center gap-2 whitespace-nowrap font-semibold'>
          <TeamLogo size={20} team={{ logo: stats.logo, full_name: stats.fullName }} />
          {stats.fullName}
        </span>
        <span className='tabular text-xs text-muted'>
          {totals.fgm}-{totals.fga} FG · {totals.fg3m}-{totals.fg3a} 3PT · {totals.ftm}-{totals.fta}{' '}
          FT
        </span>
      </div>
      <NBAEverythingBoxScoreGrid
        containerStyles='overflow-hidden border-t border-line'
        playerHref={playerHref}
        rowData={played}
        variant={view === 'full' ? 'gameFull' : 'gameBasic'}
      />
      {!!didNotPlay.length && (
        <p className='border-t border-line px-5 py-3 text-xs leading-relaxed text-muted'>
          <span className='font-semibold uppercase tracking-wider'>Did not play</span> ·{' '}
          {didNotPlay.join(', ')}
        </p>
      )}
    </div>
  );
}
