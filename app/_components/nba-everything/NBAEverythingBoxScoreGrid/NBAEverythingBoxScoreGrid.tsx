'use client';
import Link from 'next/link';
import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
  AllCommunityModule,
  CellStyle,
  ColDef,
  ICellRendererParams,
  ModuleRegistry,
  ValueFormatterParams,
  themeQuartz,
} from 'ag-grid-community';
import { GameBoxRow } from '@/helpers';
import { NBAPlayerStat } from '@/types';

ModuleRegistry.registerModules([AllCommunityModule]);

type Row = GameBoxRow | NBAPlayerStat;
type Variant = 'season' | 'gameBasic' | 'gameFull';

const gridTheme = themeQuartz.withParams({
  accentColor: 'rgb(var(--accent))',
  backgroundColor: 'rgb(var(--surface))',
  borderColor: 'rgb(var(--border))',
  browserColorScheme: 'inherit',
  cellHorizontalPadding: 10,
  chromeBackgroundColor: 'rgb(var(--surface-2))',
  fontFamily: 'inherit',
  fontSize: 13,
  foregroundColor: 'rgb(var(--text))',
  headerFontSize: 11,
  headerFontWeight: 600,
  headerHeight: 34,
  headerTextColor: 'rgb(var(--muted))',
  oddRowBackgroundColor: 'rgb(var(--surface-2) / 0.45)',
  rowBorder: false,
  rowHoverColor: 'rgb(var(--accent) / 0.08)',
  wrapperBorder: false,
  wrapperBorderRadius: 0,
});

// A custom cellClass replaces the one from type 'numericColumn', so alignment must be re-added.
const NUMERIC_CELL = 'ag-right-aligned-cell tabular';

const HEATMAP_FIELDS = ['ppg', 'rpg', 'apg', 'spg', 'bpg', 'trueFgPct'] as const;

const formatStat = (params: ValueFormatterParams<Row>, isPercentage?: boolean) => {
  if (params.value === 'DNP' || params.value == null) return '—';
  const value = isPercentage ? params.value * 100 : params.value;
  return value.toFixed(1);
};

const sortValue = (value: unknown) => (typeof value === 'number' ? value : -1);

const numericCol = (
  field: string,
  headerName: string,
  options: Partial<ColDef<Row>> & { isPercentage?: boolean } = {},
): ColDef<Row> => {
  const { isPercentage, ...rest } = options;
  return {
    field: field as ColDef<Row>['field'],
    headerName,
    width: 72,
    type: 'numericColumn',
    cellClass: NUMERIC_CELL,
    valueFormatter: params => formatStat(params, isPercentage),
    comparator: (a, b) => sortValue(a) - sortValue(b),
    ...rest,
  };
};

const countCol = (
  field: keyof GameBoxRow,
  headerName: string,
  options: Partial<ColDef<Row>> = {},
) =>
  numericCol(field, headerName, {
    width: 64,
    valueFormatter: params => String(params.value ?? '—'),
    ...options,
  });

const madeAttemptedCol = (
  colId: string,
  headerName: string,
  made: keyof GameBoxRow,
  attempted: keyof GameBoxRow,
): ColDef<Row> => ({
  colId,
  headerName,
  width: 80,
  type: 'numericColumn',
  cellClass: NUMERIC_CELL,
  valueGetter: params => {
    const row = params.data as GameBoxRow | undefined;
    return row ? `${row[made]}-${row[attempted]}` : '';
  },
  comparator: (_a, _b, nodeA, nodeB) =>
    Number((nodeA.data as GameBoxRow)?.[made]) - Number((nodeB.data as GameBoxRow)?.[made]),
});

const gamePlayerCol = (playerHref?: (playerId: number) => string): ColDef<Row> => ({
  field: 'player' as ColDef<Row>['field'],
  headerName: 'Player',
  pinned: 'left',
  minWidth: 160,
  flex: 1,
  cellClass: 'font-medium',
  cellRenderer: (params: ICellRendererParams<Row>) => {
    const row = params.data as GameBoxRow | undefined;
    if (!row) return null;
    if (playerHref && row.playerId) {
      return (
        <Link className='hover:underline' href={playerHref(row.playerId)}>
          {row.player}
        </Link>
      );
    }
    return row.player;
  },
});

// Basic columns flex so a single team fills the card, yet still fit two teams side by side (~600px each).
const fluid = (minWidth: number): Partial<ColDef<Row>> => ({ width: undefined, minWidth, flex: 1 });

const GAME_BASIC_COLUMNS = (playerHref?: (playerId: number) => string): ColDef<Row>[] => [
  { ...gamePlayerCol(playerHref), flex: undefined, minWidth: undefined, width: 140 },
  countCol('min', 'MIN', fluid(52)),
  countCol('pts', 'PTS', { cellClass: `${NUMERIC_CELL} font-semibold`, ...fluid(44) }),
  countCol('reb', 'REB', fluid(44)),
  countCol('ast', 'AST', fluid(44)),
  countCol('stl', 'STL', fluid(44)),
  countCol('blk', 'BLK', fluid(44)),
  numericCol('fgPct', 'FG%', { isPercentage: true, ...fluid(50) }),
  numericCol('fg3Pct', '3P%', { isPercentage: true, ...fluid(50) }),
  countCol('to', 'TO', fluid(40)),
];

const GAME_FULL_COLUMNS = (playerHref?: (playerId: number) => string): ColDef<Row>[] => [
  gamePlayerCol(playerHref),
  countCol('min', 'MIN'),
  countCol('pts', 'PTS', { cellClass: `${NUMERIC_CELL} font-semibold` }),
  madeAttemptedCol('fg', 'FG', 'fgm', 'fga'),
  numericCol('fgPct', 'FG%', { isPercentage: true, width: 70 }),
  madeAttemptedCol('fg3', '3PT', 'fg3m', 'fg3a'),
  numericCol('fg3Pct', '3P%', { isPercentage: true, width: 70 }),
  madeAttemptedCol('ft', 'FT', 'ftm', 'fta'),
  countCol('oreb', 'OREB'),
  countCol('dreb', 'DREB'),
  countCol('reb', 'REB'),
  countCol('ast', 'AST'),
  countCol('stl', 'STL'),
  countCol('blk', 'BLK'),
  countCol('to', 'TO'),
  countCol('pf', 'PF'),
];

type NBAEverythingBoxScoreGridProps = {
  containerStyles: string;
  isLoading?: boolean;
  playerHref?: (playerId: number) => string;
  rowData?: Row[];
  rowHeight?: number;
  variant: Variant;
};

function NBAEverythingBoxScoreGrid({
  containerStyles,
  isLoading,
  playerHref,
  rowData,
  rowHeight,
  variant,
}: NBAEverythingBoxScoreGridProps) {
  const columnMax = useMemo(() => {
    const max: Record<string, number> = {};
    HEATMAP_FIELDS.forEach(field => {
      max[field] = Math.max(
        0,
        ...(rowData ?? []).map(row => {
          const value = (row as NBAPlayerStat)[field];
          return typeof value === 'number' ? value : 0;
        }),
      );
    });
    return max;
  }, [rowData]);

  const columnDefs = useMemo<ColDef<Row>[]>(() => {
    if (variant === 'gameBasic') return GAME_BASIC_COLUMNS(playerHref);
    if (variant === 'gameFull') return GAME_FULL_COLUMNS(playerHref);

    const heatmap = (field: (typeof HEATMAP_FIELDS)[number]) => ({
      cellStyle: (params: { value: unknown }): CellStyle | undefined => {
        if (typeof params.value !== 'number' || !columnMax[field]) return undefined;
        const intensity = Math.max(0, params.value / columnMax[field]) ** 2;
        return { backgroundColor: `rgb(var(--accent) / ${(intensity * 0.32).toFixed(3)})` };
      },
    });

    return [
      {
        colId: 'player',
        headerName: 'Player',
        valueGetter: params => {
          const player = (params.data as NBAPlayerStat)?.player;
          return player ? `${player.first_name} ${player.last_name}` : '';
        },
        cellRenderer: (params: ICellRendererParams<Row>) => {
          const player = (params.data as NBAPlayerStat)?.player;
          if (!player) return null;
          const name = `${player.first_name} ${player.last_name}`;
          if (!playerHref) return name;
          return (
            <Link className='hover:underline' href={playerHref(player.id)}>
              {name}
            </Link>
          );
        },
        pinned: 'left',
        minWidth: 170,
        flex: 1,
        cellClass: 'font-medium',
      },
      {
        colId: 'pos',
        headerName: 'POS',
        valueGetter: params => (params.data as NBAPlayerStat)?.player?.position || '—',
        width: 64,
        cellClass: 'text-muted',
      },
      numericCol('ppg', 'PPG', {
        sort: 'desc',
        cellClass: `${NUMERIC_CELL} font-semibold`,
        ...heatmap('ppg'),
      }),
      numericCol('rpg', 'RPG', heatmap('rpg')),
      numericCol('apg', 'APG', heatmap('apg')),
      numericCol('spg', 'SPG', heatmap('spg')),
      numericCol('bpg', 'BPG', heatmap('bpg')),
      numericCol('topg', 'TO'),
      numericCol('fgPct', 'FG%', { isPercentage: true }),
      numericCol('fg3Pct', '3P%', { isPercentage: true }),
      numericCol('ftPct', 'FT%', { isPercentage: true }),
      numericCol('effectiveFgPct', 'eFG%', { isPercentage: true }),
      numericCol('trueFgPct', 'TS%', { isPercentage: true, ...heatmap('trueFgPct') }),
      numericCol('usgRate', 'USG%', { isPercentage: true }),
      numericCol('orpg', 'OREB'),
      numericCol('drpg', 'DREB'),
    ];
  }, [columnMax, playerHref, variant]);

  return (
    <div className={containerStyles}>
      <AgGridReact<Row>
        columnDefs={columnDefs}
        defaultColDef={{ sortable: true, suppressMovable: true, resizable: false }}
        domLayout='autoHeight'
        loading={isLoading}
        rowData={rowData}
        rowHeight={rowHeight || 36}
        suppressCellFocus
        theme={gridTheme}
      />
    </div>
  );
}

export default NBAEverythingBoxScoreGrid;
