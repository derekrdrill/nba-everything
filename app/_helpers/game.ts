import { NBAGameBoxScore } from '@/types';

type GameBoxRow = {
  player: string;
  playerId?: number;
  min: number;
  pts: number;
  reb: number;
  oreb: number;
  dreb: number;
  ast: number;
  stl: number;
  blk: number;
  to: number;
  pf: number;
  fgm: number;
  fga: number;
  fg3m: number;
  fg3a: number;
  ftm: number;
  fta: number;
  fgPct?: number;
  fg3Pct?: number;
};

type TeamTotals = Omit<GameBoxRow, 'player' | 'min' | 'fgPct' | 'fg3Pct'> & {
  fgPct: number;
  fg3Pct: number;
  ftPct: number;
};

type ComparisonStat = {
  key: string;
  label: string;
  format: 'pct' | 'count';
  /** Turnovers and fouls: fewer is better. */
  lowerIsBetter?: boolean;
  value: (totals: TeamTotals) => number;
  detail?: (totals: TeamTotals) => string;
};

const pct = (made: number, attempted: number) => (attempted ? made / attempted : 0);

/** API player names are "Last, First". */
const toDisplayName = (name: string) => {
  const [last, first] = name.split(', ');
  return first ? `${first} ${last}` : name;
};

const toGameBoxRows = (
  boxScore?: NBAGameBoxScore[],
  playerIds: Record<string, number> = {},
): GameBoxRow[] =>
  (boxScore ?? [])
    .map(row => {
      const player = toDisplayName(row.player);
      return {
        player,
        playerId: playerIds[player],
        min: Number(row.min) || 0,
        pts: row.pts,
        reb: row.reb,
        oreb: row.oreb,
        dreb: row.dreb,
        ast: row.ast,
        stl: row.stl,
        blk: row.blk,
        to: row.turnover,
        pf: row.pf,
        fgm: row.fgm,
        fga: row.fga,
        fg3m: row.fg3m,
        fg3a: row.fg3a,
        ftm: row.ftm,
        fta: row.fta,
        fgPct: row.fga ? row.fgm / row.fga : undefined,
        fg3Pct: row.fg3a ? row.fg3m / row.fg3a : undefined,
      };
    })
    .sort((a, b) => b.min - a.min);

const getTeamTotals = (rows: GameBoxRow[]): TeamTotals => {
  const sum = (key: keyof GameBoxRow) =>
    rows.reduce((total, row) => total + (Number(row[key]) || 0), 0);

  const totals = {
    pts: sum('pts'),
    reb: sum('reb'),
    oreb: sum('oreb'),
    dreb: sum('dreb'),
    ast: sum('ast'),
    stl: sum('stl'),
    blk: sum('blk'),
    to: sum('to'),
    pf: sum('pf'),
    fgm: sum('fgm'),
    fga: sum('fga'),
    fg3m: sum('fg3m'),
    fg3a: sum('fg3a'),
    ftm: sum('ftm'),
    fta: sum('fta'),
  };

  return {
    ...totals,
    fgPct: pct(totals.fgm, totals.fga),
    fg3Pct: pct(totals.fg3m, totals.fg3a),
    ftPct: pct(totals.ftm, totals.fta),
  };
};

const COMPARISON_STATS: ComparisonStat[] = [
  {
    key: 'fg',
    label: 'Field goals',
    format: 'pct',
    value: t => t.fgPct,
    detail: t => `${t.fgm}-${t.fga}`,
  },
  {
    key: 'fg3',
    label: '3-pointers',
    format: 'pct',
    value: t => t.fg3Pct,
    detail: t => `${t.fg3m}-${t.fg3a}`,
  },
  {
    key: 'ft',
    label: 'Free throws',
    format: 'pct',
    value: t => t.ftPct,
    detail: t => `${t.ftm}-${t.fta}`,
  },
  {
    key: 'reb',
    label: 'Rebounds',
    format: 'count',
    value: t => t.reb,
    detail: t => `${t.oreb} off`,
  },
  { key: 'ast', label: 'Assists', format: 'count', value: t => t.ast },
  { key: 'stl', label: 'Steals', format: 'count', value: t => t.stl },
  { key: 'blk', label: 'Blocks', format: 'count', value: t => t.blk },
  { key: 'to', label: 'Turnovers', format: 'count', lowerIsBetter: true, value: t => t.to },
];

export { COMPARISON_STATS, getTeamTotals, toDisplayName, toGameBoxRows };
export type { ComparisonStat, GameBoxRow, TeamTotals };
