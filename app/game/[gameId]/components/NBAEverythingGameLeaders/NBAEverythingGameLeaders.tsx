import { Card } from '@/components/ui';
import { NBAEverythingGameLeadersPlayer } from '@/app/game/[gameId]/components/NBAEverythingGameLeaders/components';
import { findStatLeader } from '@/app/game/[gameId]/helpers';
import { GameSides } from '@/app/game/[gameId]/types';

const LEADER_TYPES = [
  { type: 'pts', label: 'Points', short: 'PTS' },
  { type: 'reb', label: 'Rebounds', short: 'REB' },
  { type: 'ast', label: 'Assists', short: 'AST' },
  { type: 'stl', label: 'Steals', short: 'STL' },
  { type: 'blk', label: 'Blocks', short: 'BLK' },
  { type: 'turnover', label: 'Turnovers', short: 'TO' },
];

type NBAEverythingGameLeadersProps = GameSides & {
  playerHref?: (playerId: number) => string;
};

export default function NBAEverythingGameLeaders({
  away,
  home,
  playerHref,
}: NBAEverythingGameLeadersProps) {
  return (
    <Card className='h-full' subtitle='Top performer on each side' title='Leaders'>
      <ul className='flex flex-col divide-y divide-line'>
        {LEADER_TYPES.map(({ type, label, short }) => {
          const awayLeader = findStatLeader(away, type);
          const homeLeader = findStatLeader(home, type);

          return (
            <li
              key={type}
              className='grid grid-cols-[1fr_2.25rem_1fr] items-center gap-2 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[1fr_4.5rem_1fr] sm:gap-4'
              data-testid={`leaders-${type}`}
            >
              {awayLeader ? (
                <NBAEverythingGameLeadersPlayer
                  align='left'
                  leader={awayLeader}
                  playerHref={playerHref}
                  side={away}
                />
              ) : (
                <span />
              )}
              <span className='text-center text-[11px] font-semibold uppercase tracking-wider text-muted'>
                <abbr className='no-underline sm:hidden' title={label}>
                  {short}
                </abbr>
                <span className='hidden sm:inline'>{label}</span>
              </span>
              {homeLeader ? (
                <NBAEverythingGameLeadersPlayer
                  align='right'
                  leader={homeLeader}
                  playerHref={playerHref}
                  side={home}
                />
              ) : (
                <span />
              )}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
