import type { Meta, StoryObj } from '@storybook/angular';
import { VxDataGridComponent } from './data-grid.component';
import type { VxColumnDef } from './data-grid.types';
import type { VxFilterField } from '../filter-builder/filter-builder.model';

interface DemoRow {
  id: number;
  product: string;
  region: string;
  sector: string;
  amount: number;
}

const DEMO_ROWS: DemoRow[] = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  product: ['SolarMax', 'EcoCharge', 'VoltEdge'][i % 3]!,
  region: ['África', 'Europa', 'Américas'][i % 3]!,
  sector: ['Energy', 'Retail', 'Industrial'][i % 3]!,
  amount: 800 + i * 45,
}));

const DEMO_COLUMNS: VxColumnDef<DemoRow>[] = [
  { field: 'id', header: 'ID', width: 72 },
  { field: 'product', header: 'Produto' },
  { field: 'region', header: 'Região' },
  { field: 'sector', header: 'Setor' },
  { field: 'amount', header: 'Valor', width: 100 },
];

const DEMO_FIELDS: VxFilterField[] = [
  { field: 'product', label: 'Produto' },
  { field: 'region', label: 'Região' },
  { field: 'sector', label: 'Setor' },
  { field: 'amount', label: 'Valor' },
];

const meta: Meta<VxDataGridComponent<DemoRow>> = {
  title: 'Data Management/DataGrid/010-FilterPanel',
  component: VxDataGridComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Parity demo 010 — DataGrid Filter Panel with integrated FilterBuilder. ' +
          'Signals: `filterPanelVisible`, `filterFields`; Apply/Clear round-trip via shared `VxDataFilter`. ' +
          'Visual AC (internal only): research PRD image 010-DataGrid-FilterPanel.png',
      },
    },
  },
  render: () => ({
    props: {
      rows: DEMO_ROWS,
      columns: DEMO_COLUMNS,
      filterFields: DEMO_FIELDS,
    },
    template: `
      <div style="padding:1rem;height:520px;box-sizing:border-box;background:var(--vx-color-bg,transparent);font-family:var(--vx-font-sans,inherit)">
        <vx-data-grid
          [data]="rows"
          [columns]="columns"
          [filterPanelVisible]="true"
          [filterFields]="filterFields"
          [virtualScroll]="false"
        />
      </div>
    `,
  }),
};

export default meta;
type Story = StoryObj<VxDataGridComponent<DemoRow>>;

export const FilterPanel: Story = {};
