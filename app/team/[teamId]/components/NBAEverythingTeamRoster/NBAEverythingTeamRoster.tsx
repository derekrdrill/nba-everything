'use client';
import { Card } from '@/components/ui';
import { NBAEverythingBoxScoreGrid } from '@/components/nba-everything';
import { usePlayerSeasonStats } from '@/hooks';

type NBAEverythingTeamRosterProps = {
  season?: number;
  teamId: number;
};

export default function NBAEverythingTeamRoster({ season, teamId }: NBAEverythingTeamRosterProps) {
  const { data: playerStats, isError, isPending } = usePlayerSeasonStats({ season, teamId });
  const activePlayers = playerStats?.filter(player => player.ppg !== 'DNP');

  return (
    <Card
      bodyClassName='p-0 pt-3'
      subtitle='Per-game averages, regular season. Shaded cells are team leaders.'
      title='Roster'
    >
      {isError ? (
        <p className='px-5 pb-6 text-sm text-muted'>Player stats are unavailable right now.</p>
      ) : (
        <NBAEverythingBoxScoreGrid
          containerStyles='overflow-hidden rounded-b-2xl border-t border-line'
          isLoading={isPending}
          playerHref={playerId => `/player/${playerId}${season ? `?season=${season}` : ''}`}
          rowData={activePlayers}
          rowHeight={36}
          variant='season'
        />
      )}
    </Card>
  );
}
