import { Card, TeamLogo } from '@/components/ui';
import { COMPARISON_STATS } from '@/helpers';
import { NBAEverythingGameComparisonRow } from '@/app/game/[gameId]/components/NBAEverythingGameComparison/components';
import { GameSides } from '@/app/game/[gameId]/types';

export default function NBAEverythingGameComparison({ away, home }: GameSides) {
  return (
    <Card
      action={
        <div className='flex items-center gap-2 text-xs font-semibold'>
          <span className='flex items-center gap-1.5'>
            <TeamLogo size={18} team={{ logo: away.stats.logo, full_name: away.stats.fullName }} />
            {away.stats.abbrName}
          </span>
          <span className='text-muted'>vs</span>
          <span className='flex items-center gap-1.5'>
            {home.stats.abbrName}
            <TeamLogo size={18} team={{ logo: home.stats.logo, full_name: home.stats.fullName }} />
          </span>
        </div>
      }
      className='h-full'
      subtitle='Brighter bar is the team that won the stat'
      title='Team Comparison'
    >
      <div className='flex flex-col gap-4'>
        {COMPARISON_STATS.map(stat => (
          <NBAEverythingGameComparisonRow key={stat.key} away={away} home={home} stat={stat} />
        ))}
      </div>
    </Card>
  );
}
