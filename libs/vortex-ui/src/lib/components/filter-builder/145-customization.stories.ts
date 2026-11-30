import {
  ChangeDetectionStrategy,
  Component,
  signal,
} from '@angular/core';
import type { Meta, StoryObj } from '@storybook/angular';
import type { VxDataFilter } from '../data-grid/data-source';
import {
  VxFilterBuilderComponent,
  anyOfFilterExpression,
  type VxCustomFilterOperation,
  type VxFilterField,
} from './filter-builder.component';

const DEMO_FIELDS: VxFilterField[] = [
  {
    field: 'product',
    label: 'Produto',
    filterOperations: ['equals', 'anyof', 'contains'],
  },
  {
    field: 'region',
    label: 'Região',
    filterOperations: ['equals', 'anyof', 'startsWith'],
  },
  {
    field: 'sector',
    label: 'Setor',
    filterOperations: ['equals', 'contains'],
  },
  {
    field: 'amount',
    label: 'Valor',
    filterOperations: ['equals', 'gt', 'lt'],
  },
];

const CUSTOM_OPS: VxCustomFilterOperation[] = [
  {
    name: 'anyof',
    caption: 'qualquer de',
    calculateFilterExpression: anyOfFilterExpression,
  },
];

/**
 * Host showing custom ops + groupOperations + maxGroupLevel, and the
 * DataSource-compatible expression emitted on Apply.
 */
@Component({
  selector: 'vx-filter-builder-customization-demo',
  standalone: true,
  imports: [VxFilterBuilderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="vx-fb-custom">
      <vx-filter-builder
        [fields]="fields"
        [customOperations]="customOperations"
        [groupOperations]="groupOperations"
        [maxGroupLevel]="maxGroupLevel"
        (applyFilter)="onApply($event)"
      />
      <section class="vx-fb-custom__expr" aria-label="Expressões">
        <h3>Expressão DataSource (após Aplicar)</h3>
        <pre>{{ dataFilterJson() }}</pre>
      </section>
    </div>
  `,
  styles: `
    :host {
      display: block;
    }

    .vx-fb-custom {
      display: flex;
      flex-direction: column;
      gap: var(--vx-space-4, 1rem);
      padding: var(--vx-space-4, 1rem);
      box-sizing: border-box;
      min-height: 420px;
      background: var(--vx-color-bg, transparent);
      font-family: var(--vx-font-sans, inherit);
    }

    .vx-fb-custom__expr {
      border: 1px solid var(--vx-color-border, #ccc);
      border-radius: var(--vx-radius-md, 6px);
      background: var(--vx-color-surface, #fff);
      padding: var(--vx-space-3, 0.75rem);
    }

    .vx-fb-custom__expr h3 {
      margin: 0 0 var(--vx-space-2, 0.5rem);
      font-size: var(--vx-font-size-sm, 0.875rem);
      color: var(--vx-color-text-secondary, #666);
      font-weight: var(--vx-font-weight-semibold, 600);
    }

    .vx-fb-custom__expr pre {
      margin: 0;
      font-size: var(--vx-font-size-xs, 0.75rem);
      white-space: pre-wrap;
      word-break: break-word;
      color: var(--vx-color-text, #111);
    }
  `,
})
class FilterBuilderCustomizationDemoComponent {
  readonly fields = DEMO_FIELDS;
  readonly customOperations = CUSTOM_OPS;
  readonly groupOperations: Array<'and' | 'or'> = ['and', 'or'];
  readonly maxGroupLevel = 1;
  readonly dataFilterJson = signal('null');

  onApply(filter: VxDataFilter | null): void {
    this.dataFilterJson.set(filter ? JSON.stringify(filter, null, 2) : 'null');
  }
}

const meta: Meta<VxFilterBuilderComponent> = {
  title: 'Data Management/FilterBuilder/145-Customization',
  component: VxFilterBuilderComponent,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Parity demo 145 — FilterBuilder customization. Signals: `fields` ' +
          '(per-field `filterOperations`), `customOperations` (e.g. `anyof` + ' +
          '`calculateFilterExpression`), `groupOperations`, `maxGroupLevel`. ' +
          'Visual AC (internal only): research PRD image 145-FilterBuilder-Customization.png',
      },
    },
  },
  render: () => ({
    template: `<vx-filter-builder-customization-demo />`,
    moduleMetadata: {
      imports: [FilterBuilderCustomizationDemoComponent],
    },
  }),
};

export default meta;
type Story = StoryObj<VxFilterBuilderComponent>;

export const Customization: Story = {};
