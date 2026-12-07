'use client';
import { Skeleton, Sparkline, StatTile } from '@/components/ui';
import { useThemeTokens } from '@/hooks';
import { formatOrdinal, formatSigned, SeasonSummary, tokenColor } from '@/helpers';
import { NBATeamStats } from '@/types';

type NBAEverythingTeamStatTilesProps = {
  isPending: boolean;
  seasonData?: NBATeamStats;
  summary: SeasonSummary;
};

const average = (values: number[]) =>
  values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;

const rolling = (values: number[], window: number) =>
  values.slice(window - 1).map((_, index) => average(values.slice(index, index + window)));

const Rank = ({ label, rank }: { label?: string; rank?: number }) =>
  typeof rank === 'number' ? (
    <p className='text-xs text-muted'>
      {formatOrdinal(rank)}
      {label ? ` ${label}` : ''} in the league
    </p>
  ) : null;

const toneOf = (value: number, invert = false) => {
  if (Math.abs(value) < 0.05) return 'neutral' as const;
  return value > 0 !== invert ? ('up' as const) : ('down' as const);
};

export default function NBAEverythingTeamStatTiles({
  isPending,
  seasonData,
  summary,
}: NBAEverythingTeamStatTilesProps) {
  const { tokens } = useThemeTokens();

  if (isPending) {
    return (
      <div className='grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'>
        {Array.from({ length: 6 }).map((_, index) => (
          <Skeleton key={index} className='h-28 rounded-xl' />
        ))}
      </div>
    );
  }

  if (!seasonData) return null;

  const { avgMargin, games, lastTenRegular, opponentPpg, ppg } = summary;
  const scoringTrend = rolling(
    games.map(game => game.teamScore),
    5,
  );
  const allowedTrend = rolling(
    games.map(game => game.opponentScore),
    5,
  );
  const marginTrend = rolling(
    games.map(game => game.margin),
    10,
  );
  const lastTen = lastTenRegular;
  const lastTenDelta = average(lastTen.map(game => game.teamScore)) - ppg;
  const lastTenAllowedDelta = average(lastTen.map(game => game.opponentScore)) - opponentPpg;

  return (
    <div className='grid animate-fade-in grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'>
      <StatTile
        delta={
          lastTen.length
            ? { label: `L10 ${formatSigned(lastTenDelta)}`, tone: toneOf(lastTenDelta) }
            : undefined
        }
        hint='Points per game (regular season). Trend is a 5-game rolling average.'
        label='Points'
        value={ppg.toFixed(1)}
      >
        <Sparkline color={tokenColor(tokens, 'accent')} data={scoringTrend} />
        <Rank rank={seasonData.ranks?.ppgRank} />
      </StatTile>
      <StatTile
        delta={
          lastTen.length
            ? {
                label: `L10 ${formatSigned(lastTenAllowedDelta)}`,
                tone: toneOf(lastTenAllowedDelta, true),
              }
            : undefined
        }
        hint='Points allowed per game (regular season)'
        label='Allowed'
        value={opponentPpg.toFixed(1)}
      >
        <Sparkline color={tokenColor(tokens, 'muted')} data={allowedTrend} />
      </StatTile>
      <StatTile
        delta={{ label: avgMargin >= 0 ? 'Outscoring' : 'Outscored', tone: toneOf(avgMargin) }}
        hint='Average point differential per game (regular season)'
        label='Margin'
        value={formatSigned(avgMargin)}
      >
        <Sparkline color={tokenColor(tokens, avgMargin >= 0 ? 'win' : 'loss')} data={marginTrend} />
      </StatTile>
      <StatTile label='Rebounds' value={seasonData.rpg.toFixed(1)} hint='Rebounds per game'>
        <Rank rank={seasonData.ranks?.rpgRank} />
      </StatTile>
      <StatTile label='Assists' value={seasonData.apg.toFixed(1)} hint='Assists per game'>
        <Rank rank={seasonData.ranks?.apgRank} />
      </StatTile>
      <StatTile
        hint='Steals + blocks per game'
        label='Stocks'
        value={(seasonData.spg + seasonData.bpg).toFixed(1)}
      >
        <p className='tabular text-xs text-muted'>
          {seasonData.spg.toFixed(1)} STL · {seasonData.bpg.toFixed(1)} BLK
        </p>
        <Rank rank={seasonData.ranks?.spgRank} label='STL' />
        <Rank rank={seasonData.ranks?.bpgRank} label='BLK' />
      </StatTile>
    </div>
  );
}
