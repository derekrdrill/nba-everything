import classNames from 'classnames';

import { PlayerHeadshot } from '@/components/ui';
import { rgbToCss } from '@/helpers';
import { NBAGameStat } from '@/types';
import { GameSide } from '@/app/game/[gameId]/types';

type NBAEverythingGameLeadersPlayerProps = {
  /** The home leader mirrors the away leader so both totals sit next to the stat label. */
  align: 'left' | 'right';
  leader: NBAGameStat;
  side: GameSide;
};

export default function NBAEverythingGameLeadersPlayer({
  align,
  leader,
  side,
}: NBAEverythingGameLeadersPlayerProps) {
  const { first_name: firstName, head_shot: headShot, position } = leader.player;
  const lastName = leader.player.proper_last_name || leader.player.last_name;
  const fullName = `${firstName} ${lastName}`;

  return (
    <div
      className={classNames('flex min-w-0 items-center gap-2 sm:gap-3', {
        'flex-row-reverse text-right': align === 'right',
      })}
    >
      <PlayerHeadshot color={rgbToCss(side.color)} name={fullName} src={headShot} />
      <div className='min-w-0'>
        <p className='truncate text-sm font-medium' title={fullName}>
          <span className='hidden sm:inline'>{firstName} </span>
          {lastName}
        </p>
        <p className='text-xs text-muted'>{position || side.stats.abbrName}</p>
      </div>
      <span
        className={classNames('tabular font-display text-xl font-bold sm:text-2xl', {
          'ml-auto': align === 'left',
          'mr-auto': align === 'right',
        })}
      >
        {leader.total}
      </span>
    </div>
  );
}
