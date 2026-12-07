'use client';
import { Skeleton, Sparkline, StatTile } from '@/components/ui';
import { useThemeTokens } from '@/hooks';
import {
  average,
  formatAverage,
  formatSigned,
  playerStatSeries,
  PlayerSeasonSummary,
  rolling,
  tokenColor,
} from '@/helpers';
import { NBAPlayerSeasonStats } from '@/types';

type NBAEverythingPlayerStatTilesProps = {
  isPending: boolean;
  seasonData?: NBAPlayerSeasonStats;
  summary: PlayerSeasonSummary;
};

const TILES = [
  { key: 'ppg', field: 'pts', label: 'Points', hint: 'Points per game (regular season)' },
  { key: 'rpg', field: 'reb', label: 'Rebounds', hint: 'Rebounds per game (regular season)' },
  { key: 'apg', field: 'ast', label: 'Assists', hint: 'Assists per game (regular season)' },
  { key: 'spg', field: 'stl', label: 'Steals', hint: 'Steals per game (regular season)' },
  { key: 'bpg', field: 'blk', label: 'Blocks', hint: 'Blocks per game (regular season)' },
  {
    key: 'topg',
    field: 'turnover',
    label: 'Turnovers',
    hint: 'Turnovers per game (regular season)',
    invert: true,
  },
] as const;

const toneOf = (value: number, invert = false) => {
  if (Math.abs(value) < 0.05) return 'neutral' as const;
  return value > 0 !== invert ? ('up' as const) : ('down' as const);
};

export default function NBAEverythingPlayerStatTiles({
  isPending,
  seasonData,
  summary,
}: NBAEverythingPlayerStatTilesProps) {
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

  const lastTenPlayed = summary.lastTen.filter(game => game.min > 0);

  return (
    <div className='grid animate-fade-in grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6'>
      {TILES.map(tile => {
        const value = seasonData[tile.key];
        const series = playerStatSeries(summary.chronological, tile.field);
        const trend = rolling(series, 5);
        const lastTenAvg = average(lastTenPlayed.map(game => Number(game[tile.field]) || 0));
        const seasonAvg = typeof value === 'number' ? value : lastTenAvg;
        const delta =
          lastTenPlayed.length && typeof value === 'number' ? lastTenAvg - seasonAvg : 0;

        return (
          <StatTile
            delta={
              lastTenPlayed.length && typeof value === 'number'
                ? {
                    label: `L10 ${formatSigned(delta)}`,
                    tone: toneOf(delta, 'invert' in tile && tile.invert),
                  }
                : undefined
            }
            hint={tile.hint}
            key={tile.key}
            label={tile.label}
            value={formatAverage(value)}
          >
            {trend.length > 1 && (
              <Sparkline
                color={tokenColor(tokens, 'invert' in tile && tile.invert ? 'loss' : 'accent')}
                data={trend}
              />
            )}
          </StatTile>
        );
      })}
    </div>
  );
}
