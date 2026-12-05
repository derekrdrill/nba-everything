import NBAEverythingTeam from '@/app/team/[teamId]/components/NBAEverythingTeam/NBAEverythingTeam';

export default async function TeamPage({ params, searchParams }: PageProps<'/team/[teamId]'>) {
  const { teamId } = await params;
  const { season } = await searchParams;
  const seasonNumber = Number(Array.isArray(season) ? season[0] : season);

  return (
    <NBAEverythingTeam
      season={Number.isFinite(seasonNumber) && seasonNumber > 0 ? seasonNumber : undefined}
      teamId={Number(teamId)}
    />
  );
}
