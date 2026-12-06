import classNames from 'classnames';
import Link from 'next/link';

import { TeamLogo } from '@/components/ui';
import { rgbToCss } from '@/helpers';
import { GameSide } from '@/app/game/[gameId]/types';

type NBAEverythingGameScoreboardTeamProps = {
  /** The home team mirrors the away team from `md` up; both stack logo, name, score on phones. */
  align: 'left' | 'right';
  side: GameSide;
};

export default function NBAEverythingGameScoreboardTeam({
  align,
  side,
}: NBAEverythingGameScoreboardTeamProps) {
  const { color, isWinner, label, stats, team } = side;

  const identity = (
    <div
      className={classNames('flex items-center gap-3 md:gap-4', {
        'md:flex-row-reverse md:text-right': align === 'right',
      })}
    >
      <span
        className='flex h-16 w-16 shrink-0 items-center justify-center rounded-full md:h-20 md:w-20 lg:h-24 lg:w-24'
        style={{ backgroundColor: rgbToCss(color, 0.14) }}
      >
        <TeamLogo
          className='h-10 w-10 md:h-14 md:w-14 lg:h-16 lg:w-16'
          size={64}
          team={{ logo: stats.logo ?? team?.logo, full_name: stats.fullName }}
        />
      </span>
      <div className='min-w-0'>
        <p className='text-xs font-semibold uppercase tracking-wider text-muted'>{label}</p>
        <p className='font-display text-xl font-bold uppercase leading-tight md:text-2xl lg:text-3xl'>
          <span className='lg:hidden'>{team?.name ?? stats.abbrName}</span>
          <span className='hidden lg:inline'>{stats.fullName}</span>
        </p>
      </div>
    </div>
  );

  return (
    <div
      className={classNames('flex min-w-0 flex-1 items-center justify-between gap-4', {
        'md:flex-row-reverse': align === 'right',
      })}
    >
      {team ? (
        <Link className='min-w-0 transition-opacity hover:opacity-80' href={`/team/${team.id}`}>
          {identity}
        </Link>
      ) : (
        identity
      )}
      <span className='relative flex shrink-0 items-center'>
        <span
          className={classNames('tabular font-display text-5xl font-bold md:text-6xl lg:text-7xl', {
            'text-muted': !isWinner,
          })}
          data-testid={`${label.toLowerCase()}-score`}
        >
          {stats.score}
        </span>
        {isWinner && (
          <span
            aria-label='Winner'
            className={classNames(
              'absolute top-1/2 hidden h-0 w-0 -translate-y-1/2 border-y-[7px] border-y-transparent md:block',
              {
                '-right-5 border-r-[9px] border-r-fg': align === 'left',
                '-left-5 border-l-[9px] border-l-fg': align === 'right',
              },
            )}
            role='img'
          />
        )}
      </span>
    </div>
  );
}
