import {
  type VxCompoundFilter,
  type VxDataFilter,
  type VxFilterOperator,
  type VxFilterState,
} from '../data-grid/data-source';

export type { VxFilterOperator };

/** Built-in operators always available unless a field restricts `filterOperations`. */
export const VX_BUILTIN_FILTER_OPERATORS: readonly VxFilterOperator[] = [
  'contains',
  'equals',
  'startsWith',
  'gt',
  'lt',
] as const;

export interface VxCustomFilterOperation {
  /** Operator name stored on conditions (e.g. `anyof`). */
  name: string;
  caption: string;
  /**
   * Convert the UI value into a DataSource-compatible filter.
   * When omitted, the condition is emitted as a single leaf with `operator: name`
   * (only useful if DataSource understands that op).
   */
  calculateFilterExpression?: (
    filterValue: string,
    field: string
  ) => VxDataFilter | null;
}

export interface VxFilterField {
  field: string;
  label: string;
  /**
   * Allowed operator names for this field (built-in and/or custom).
   * When omitted, all built-ins + all customOperations are offered.
   */
  filterOperations?: readonly string[];
}

export interface VxFilterCondition {
  id: string;
  field: string;
  /** Built-in `VxFilterOperator` or a custom operation `name`. */
  operator: string;
  value: string;
}

export type VxFilterGroupLogic = 'and' | 'or';

/** Nested group under the root (max depth 1 — conditions only, no further groups). */
export interface VxFilterNestedGroup {
  id: string;
  logic: VxFilterGroupLogic;
  conditions: VxFilterCondition[];
}

export interface VxFilterBuilderValue {
  logic: VxFilterGroupLogic;
  conditions: VxFilterCondition[];
  /** Nested AND/OR groups (depth ≤ 1 under root). */
  groups: VxFilterNestedGroup[];
}

let filterSeq = 0;
function nextId(prefix = 'fc'): string {
  filterSeq += 1;
  return `${prefix}-${filterSeq}`;
}

export function emptyFilterBuilderValue(): VxFilterBuilderValue {
  return { logic: 'and', conditions: [], groups: [] };
}

function isCompleteCondition(c: VxFilterCondition): boolean {
  return Boolean(c.field && c.value !== '');
}

function isBuiltinOperator(op: string): op is VxFilterOperator {
  return (VX_BUILTIN_FILTER_OPERATORS as readonly string[]).includes(op);
}

function conditionToState(c: VxFilterCondition): VxFilterState {
  return {
    field: c.field,
    value: c.value,
    operator: isBuiltinOperator(c.operator) ? c.operator : 'contains',
  };
}

function conditionToFilter(
  c: VxFilterCondition,
  customOperations: readonly VxCustomFilterOperation[] | undefined
): VxDataFilter | null {
  if (!isCompleteCondition(c)) return null;

  const custom = customOperations?.find((op) => op.name === c.operator);
  if (custom?.calculateFilterExpression) {
    return custom.calculateFilterExpression(c.value, c.field);
  }
  if (custom) {
    // Custom without converter — emit as equals leaf so DataSource stays valid.
    return { field: c.field, value: c.value, operator: 'equals' };
  }
  if (!isBuiltinOperator(c.operator)) {
    return { field: c.field, value: c.value, operator: 'contains' };
  }
  return conditionToState(c);
}

/**
 * Convert the builder expression model into a DataSource-compatible filter.
 * Incomplete conditions (empty value) are skipped. Empty model → `null`.
 * Custom ops use `calculateFilterExpression` when provided.
 */
export function toDataFilter(
  value: VxFilterBuilderValue,
  customOperations?: readonly VxCustomFilterOperation[]
): VxDataFilter | null {
  const rootFilters: Array<VxFilterState | VxCompoundFilter> = [];

  for (const c of value.conditions) {
    const part = conditionToFilter(c, customOperations);
    if (part) rootFilters.push(part);
  }

  for (const group of value.groups ?? []) {
    const childFilters: VxDataFilter[] = [];
    for (const c of group.conditions) {
      const part = conditionToFilter(c, customOperations);
      if (part) childFilters.push(part);
    }
    if (childFilters.length === 0) continue;
    if (childFilters.length === 1) {
      rootFilters.push(childFilters[0]!);
    } else {
      rootFilters.push({ logic: group.logic, filters: childFilters });
    }
  }

  if (rootFilters.length === 0) return null;
  if (rootFilters.length === 1) return rootFilters[0]!;
  return { logic: value.logic, filters: rootFilters };
}

/** Default operators offered for a field (built-ins + custom names). */
export function operatorsForField(
  field: VxFilterField | undefined,
  customOperations: readonly VxCustomFilterOperation[] = []
): string[] {
  const customNames = customOperations.map((op) => op.name);
  const all = [...VX_BUILTIN_FILTER_OPERATORS, ...customNames];
  if (!field?.filterOperations?.length) return all;
  const allowed = new Set(field.filterOperations);
  return all.filter((op) => allowed.has(op));
}

export function createCondition(
  fields: VxFilterField[],
  customOperations: readonly VxCustomFilterOperation[] = []
): VxFilterCondition {
  const field = fields[0];
  const ops = operatorsForField(field, customOperations);
  return {
    id: nextId('fc'),
    field: field?.field ?? '',
    operator: ops[0] ?? 'contains',
    value: '',
  };
}

export function createNestedGroup(
  fields: VxFilterField[],
  customOperations: readonly VxCustomFilterOperation[] = []
): VxFilterNestedGroup {
  return {
    id: nextId('fg'),
    logic: 'and',
    conditions: [createCondition(fields, customOperations)],
  };
}

export function normalizeFilterBuilderValue(
  value: VxFilterBuilderValue
): VxFilterBuilderValue {
  return {
    logic: value.logic ?? 'and',
    conditions: value.conditions ?? [],
    groups: value.groups ?? [],
  };
}

/** Demo helper: comma-separated values → OR of equals (DX `anyof` parity). */
export function anyOfFilterExpression(
  filterValue: string,
  field: string
): VxDataFilter | null {
  const parts = filterValue
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (parts.length === 0) return null;
  if (parts.length === 1) {
    return { field, value: parts[0]!, operator: 'equals' };
  }
  return {
    logic: 'or',
    filters: parts.map((value) => ({
      field,
      value,
      operator: 'equals' as const,
    })),
  };
}
