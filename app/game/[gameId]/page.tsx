import NBAEverythingGame from '@/app/game/[gameId]/components';

export default async function GamePage({ params }: PageProps<'/game/[gameId]'>) {
  const { gameId } = await params;
  return <NBAEverythingGame gameId={Number(gameId)} />;
}
