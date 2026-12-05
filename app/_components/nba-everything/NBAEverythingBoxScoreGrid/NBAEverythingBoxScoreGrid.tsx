'use client';
import { useMemo } from 'react';
import { AgGridReact } from 'ag-grid-react';
import {
  AllCommunityModule,
  CellStyle,
  ColDef,
  ModuleRegistry,
  ValueFormatterParams,
  themeQuartz,
} from 'ag-grid-community';
import { NBABoxScoreShort, NBAPlayerStat } from '@/types';

ModuleRegistry.registerModules([AllCommunityModule]);

type Row = NBABoxScoreShort | NBAPlayerStat;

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
    comparator: (a, b) => (a === 'DNP' ? -1 : a) - (b === 'DNP' ? -1 : b),
    ...rest,
  };
};

type NBAEverythingBoxScoreGridProps = {
  containerStyles: string;
  isLoading?: boolean;
  isPlayerSeasonStats?: boolean;
  rowData?: Row[];
  rowHeight?: number;
};

function NBAEverythingBoxScoreGrid({
  containerStyles,
  rowData,
  isLoading,
  isPlayerSeasonStats,
  rowHeight,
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

  const heatmap = (field: (typeof HEATMAP_FIELDS)[number]) => ({
    cellStyle: (params: { value: unknown }): CellStyle | undefined => {
      if (typeof params.value !== 'number' || !columnMax[field]) return undefined;
      const intensity = Math.max(0, params.value / columnMax[field]) ** 2;
      return { backgroundColor: `rgb(var(--accent) / ${(intensity * 0.32).toFixed(3)})` };
    },
  });

  const gameColumns: ColDef<Row>[] = [
    { field: 'player', headerName: 'Player', pinned: 'left', minWidth: 150, flex: 1 },
    { field: 'min', headerName: 'MIN', sort: 'desc', width: 70, type: 'numericColumn' },
    { field: 'pts', headerName: 'PTS', width: 70, type: 'numericColumn', cellClass: `${NUMERIC_CELL} font-semibold` },
    { field: 'reb', headerName: 'REB', width: 70, type: 'numericColumn' },
    { field: 'ast', headerName: 'AST', width: 70, type: 'numericColumn' },
    { field: 'stl', headerName: 'STL', width: 70, type: 'numericColumn' },
    { field: 'blk', headerName: 'BLK', width: 70, type: 'numericColumn' },
    { field: 'fg%', headerName: 'FG%', width: 76, type: 'numericColumn' },
    { field: '3p%', headerName: '3P%', width: 76, type: 'numericColumn' },
    { field: 'to', headerName: 'TO', width: 64, type: 'numericColumn' },
  ];

  const seasonColumns: ColDef<Row>[] = [
    {
      colId: 'player',
      headerName: 'Player',
      valueGetter: params => {
        const player = (params.data as NBAPlayerStat)?.player;
        return player ? `${player.first_name} ${player.last_name}` : '';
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
    numericCol('ppg', 'PPG', { sort: 'desc', cellClass: `${NUMERIC_CELL} font-semibold`, ...heatmap('ppg') }),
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

  return (
    <div className={containerStyles}>
      <AgGridReact<Row>
        columnDefs={isPlayerSeasonStats ? seasonColumns : gameColumns}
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
