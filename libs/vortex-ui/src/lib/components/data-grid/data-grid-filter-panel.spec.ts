import { describe, expect, it } from 'vitest';
import {
  evaluateFilter,
  hasActiveFilter,
  type VxDataFilter,
} from './data-source';

/**
 * Mirrors VxDataGridComponent.effectiveFilter + filteredClientRows when the
 * Filter Panel is visible. Full component TestBed is blocked by vortex-ui/ai.
 */
function effectiveFilter(
  filter: VxDataFilter | null,
  panelVisible: boolean,
  panelEnabled: boolean
): VxDataFilter | null {
  if (panelVisible && !panelEnabled) return null;
  return filter;
}

function filteredRows<T extends Record<string, unknown>>(
  rows: T[],
  filter: VxDataFilter | null,
  panelVisible: boolean,
  panelEnabled: boolean
): T[] {
  const applied = effectiveFilter(filter, panelVisible, panelEnabled);
  if (hasActiveFilter(applied)) {
    return rows.filter((row) => evaluateFilter(row, applied));
  }
  return rows;
}

interface Row {
  id: number;
  product: string;
  region: string;
}

const rows: Row[] = [
  { id: 1, product: 'SolarMax', region: 'África' },
  { id: 2, product: 'EcoCharge', region: 'Europa' },
  { id: 3, product: 'SolarMax', region: 'Europa' },
  { id: 4, product: 'VoltEdge', region: 'Américas' },
];

const solarFilter: VxDataFilter = {
  field: 'product',
  value: 'SolarMax',
  operator: 'equals',
};

describe('DataGrid Filter Panel effective filter', () => {
  it('Apply with panel enabled narrows rows', () => {
    expect(
      filteredRows(rows, solarFilter, true, true).map((r) => r.id)
    ).toEqual([1, 3]);
  });

  it('Clear (null filter) restores full local set', () => {
    expect(filteredRows(rows, null, true, true).map((r) => r.id)).toEqual([
      1, 2, 3, 4,
    ]);
  });

  it('Disable panel keeps expression but shows all rows', () => {
    expect(
      filteredRows(rows, solarFilter, true, false).map((r) => r.id)
    ).toEqual([1, 2, 3, 4]);
    expect(effectiveFilter(solarFilter, true, false)).toBeNull();
    expect(effectiveFilter(solarFilter, true, true)).toEqual(solarFilter);
  });

  it('Panel hidden does not suspend filtering', () => {
    expect(
      filteredRows(rows, solarFilter, false, false).map((r) => r.id)
    ).toEqual([1, 3]);
  });

  it('Compound Apply through panel path matches both arms', () => {
    const filter: VxDataFilter = {
      logic: 'and',
      filters: [
        { field: 'product', value: 'SolarMax', operator: 'equals' },
        { field: 'region', value: 'Europa', operator: 'equals' },
      ],
    };
    expect(filteredRows(rows, filter, true, true).map((r) => r.id)).toEqual([
      3,
    ]);
  });
});
