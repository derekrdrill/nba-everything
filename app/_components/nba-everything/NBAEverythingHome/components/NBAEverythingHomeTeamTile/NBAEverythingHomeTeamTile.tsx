import Link from 'next/link';

import { TeamLogo } from '@/components/ui';
import { NBATeam } from '@/types';

export default function NBAEverythingHomeTeamTile({ team }: { team: NBATeam }) {
  return (
    <Link
      className='group relative flex items-center gap-3 overflow-hidden rounded-xl border border-line bg-surface px-3 py-2.5 transition hover:-translate-y-0.5 hover:border-transparent hover:shadow-card'
      href={`/team/${team.id}`}
      style={{ '--team': `#${team.colors.primary}` } as React.CSSProperties}
    >
      <span className='absolute inset-y-0 left-0 w-1 bg-[var(--team)] opacity-0 transition-opacity group-hover:opacity-100' />
      <TeamLogo size={32} team={team} />
      <span className='min-w-0'>
        <span className='block truncate text-xs text-muted'>{team.city}</span>
        <span className='block truncate font-semibold leading-tight'>{team.name}</span>
      </span>
    </Link>
  );
}
