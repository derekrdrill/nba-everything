import NBAEverythingPlayer from '@/app/player/[playerId]/components';

export default async function PlayerPage({
  params,
  searchParams,
}: PageProps<'/player/[playerId]'>) {
  const { playerId } = await params;
  const { season } = await searchParams;
  const seasonNumber = Number(Array.isArray(season) ? season[0] : season);

  return (
    <NBAEverythingPlayer
      playerId={Number(playerId)}
      season={Number.isFinite(seasonNumber) && seasonNumber > 0 ? seasonNumber : undefined}
    />
  );
}
