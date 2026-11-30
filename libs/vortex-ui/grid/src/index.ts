/**
 * Secondary entry: `vortex-ui/grid` (alias monorepo `@vortex-ui/grid`).
 *
 * Tree-shakeable Data Management family surface — prefer this import path over
 * the root `vortex-ui` barrel when you only need grid / filter / local DataSource.
 *
 * AI Bridge stays on `vortex-ui/ai`. DataGrid AI chrome is opt-in via the `ai`
 * input (default off); the dialog modules are co-located for Signals wiring.
 */

export {
  VxDataGridComponent,
  VxArrayDataSource,
  VxRemoteMockDataSource,
  evaluateFilter,
  hasActiveFilter,
  isCompoundFilter,
  exportRowsToCsv,
} from '../../src/lib/components/data-grid/data-grid.component';

export type {
  VxColumnDef,
  VxSortState,
  VxDataGridConfig,
  VxVirtualRange,
  VxCellEditEvent,
  VxArrayDataSourceOptions,
  VxArrayGroup,
  VxCompoundFilter,
  VxDataFilter,
  VxDataSource,
  VxDataSourceLoadOptions,
  VxDataSourceLoadResult,
  VxFilterOperator,
  VxFilterState,
} from '../../src/lib/components/data-grid/data-grid.component';

export { VxFilterBuilderComponent } from '../../src/lib/components/filter-builder/filter-builder.component';

export {
  anyOfFilterExpression,
  emptyFilterBuilderValue,
  operatorsForField,
  toDataFilter,
  createCondition,
  createNestedGroup,
} from '../../src/lib/components/filter-builder/filter-builder.model';

export type {
  VxCustomFilterOperation,
  VxFilterField,
  VxFilterCondition,
  VxFilterGroupLogic,
  VxFilterNestedGroup,
  VxFilterBuilderValue,
} from '../../src/lib/components/filter-builder/filter-builder.model';
