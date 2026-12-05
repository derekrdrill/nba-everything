import NBAEverythingGame from '@/app/game/[gameId]/components/NBAEverythingGame/NBAEverythingGame';

export default async function GamePage({ params }: PageProps<'/game/[gameId]'>) {
  const { gameId } = await params;
  return <NBAEverythingGame gameId={Number(gameId)} />;
}
