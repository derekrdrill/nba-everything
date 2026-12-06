import classNames from 'classnames';
import Link from 'next/link';
import { ChevronRightIcon } from '@heroicons/react/20/solid';

import { TeamLogo } from '@/components/ui';
import { formatGameDate, formatSigned, TeamGame } from '@/helpers';

export default function NBAEverythingTeamScheduleRow({ game }: { game: TeamGame }) {
  return (
    <Link
      className='group grid grid-cols-[3.25rem_1fr_auto_auto] items-center gap-3 rounded-lg px-2 py-2 transition-colors hover:bg-surface-2'
      href={`/game/${game.id}`}
    >
      <span className='tabular text-xs text-muted'>{formatGameDate(game.date)}</span>
      <span className='flex min-w-0 items-center gap-2'>
        <span className='w-4 text-xs text-muted'>{game.isHome ? 'vs' : '@'}</span>
        <TeamLogo size={22} team={game.opponent} />
        <span className='truncate font-medium'>
          {game.opponent?.name ?? game.opponent?.abbreviation}
        </span>
        {game.isPostseason && (
          <span className='rounded bg-accent/15 px-1 py-px text-[10px] font-bold uppercase text-accent'>
            PO
          </span>
        )}
      </span>
      <span className='tabular flex items-center gap-2 text-sm'>
        <span
          className={classNames('w-4 text-center font-bold', {
            'text-win': game.isWin,
            'text-loss': !game.isWin,
          })}
        >
          {game.isWin ? 'W' : 'L'}
        </span>
        <span className='font-semibold'>
          {game.teamScore}–{game.opponentScore}
        </span>
      </span>
      <span className='flex items-center gap-1'>
        <span
          className={classNames('tabular w-9 text-right text-xs font-medium', {
            'text-win': game.isWin,
            'text-loss': !game.isWin,
          })}
        >
          {formatSigned(game.margin, 0)}
        </span>
        <ChevronRightIcon className='h-4 w-4 text-muted opacity-0 transition-opacity group-hover:opacity-100' />
      </span>
    </Link>
  );
}
